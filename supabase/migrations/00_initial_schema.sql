-- Enum Types
CREATE TYPE course_status AS ENUM ('draft', 'submitted', 'changes_requested', 'published');
CREATE TYPE block_type AS ENUM ('text', 'image', 'quiz', 'interactive');

-- Users Table (Extends auth.users to store role information)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'writer', 'student')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Courses Table
CREATE TABLE public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  status course_status NOT NULL DEFAULT 'draft',
  thumbnail_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Writer Course Assignments (Many-to-Many)
CREATE TABLE public.writer_course_assignments (
  writer_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  PRIMARY KEY (writer_id, course_id)
);

-- Lessons Table
CREATE TABLE public.lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Content Blocks Table
CREATE TABLE public.content_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  type block_type NOT NULL,
  order_index INTEGER NOT NULL,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Review Comments Table
CREATE TABLE public.review_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
  block_id UUID REFERENCES public.content_blocks(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-----------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-----------------------------------------------------------

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.writer_course_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_comments ENABLE ROW LEVEL SECURITY;

-- Helper function to get current user role from public.users table
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS TEXT AS $$
  SELECT role FROM public.users WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER;

-----------------------------------------------------------
-- USERS POLICIES
-----------------------------------------------------------
-- Admins can read/write everything. Users can read their own row.
CREATE POLICY "Admins have full access to users" ON public.users
  FOR ALL USING (get_current_user_role() = 'admin');

CREATE POLICY "Users can read own data" ON public.users
  FOR SELECT USING (auth.uid() = id);

-----------------------------------------------------------
-- COURSES POLICIES
-----------------------------------------------------------
-- Admins have full access
CREATE POLICY "Admins have full access to courses" ON public.courses
  FOR ALL USING (get_current_user_role() = 'admin');

-- Writers can SELECT assigned courses
CREATE POLICY "Writers can view assigned courses" ON public.courses
  FOR SELECT USING (
    get_current_user_role() = 'writer' AND 
    EXISTS (SELECT 1 FROM public.writer_course_assignments WHERE course_id = courses.id AND writer_id = auth.uid())
  );

-- Writers can UPDATE assigned courses ONLY IF draft or changes_requested
CREATE POLICY "Writers can update assigned courses" ON public.courses
  FOR UPDATE USING (
    get_current_user_role() = 'writer' AND 
    EXISTS (SELECT 1 FROM public.writer_course_assignments WHERE course_id = courses.id AND writer_id = auth.uid()) AND
    status IN ('draft', 'changes_requested')
  );

-- Students can view only published courses
CREATE POLICY "Students can view published courses" ON public.courses
  FOR SELECT USING (
    get_current_user_role() = 'student' AND 
    status = 'published'
  );

-----------------------------------------------------------
-- WRITER_COURSE_ASSIGNMENTS POLICIES
-----------------------------------------------------------
CREATE POLICY "Admins have full access to assignments" ON public.writer_course_assignments
  FOR ALL USING (get_current_user_role() = 'admin');

CREATE POLICY "Writers can view their own assignments" ON public.writer_course_assignments
  FOR SELECT USING (
    get_current_user_role() = 'writer' AND writer_id = auth.uid()
  );

-----------------------------------------------------------
-- LESSONS POLICIES
-----------------------------------------------------------
CREATE POLICY "Admins have full access to lessons" ON public.lessons
  FOR ALL USING (get_current_user_role() = 'admin');

-- Writers can view and modify lessons for their assigned courses if editable
CREATE POLICY "Writers can manage lessons for assigned courses" ON public.lessons
  FOR ALL USING (
    get_current_user_role() = 'writer' AND 
    EXISTS (
      SELECT 1 FROM public.courses c
      JOIN public.writer_course_assignments wca ON c.id = wca.course_id
      WHERE c.id = lessons.course_id 
        AND wca.writer_id = auth.uid()
    )
  )
  WITH CHECK (
    get_current_user_role() = 'writer' AND 
    EXISTS (
      SELECT 1 FROM public.courses c
      JOIN public.writer_course_assignments wca ON c.id = wca.course_id
      WHERE c.id = lessons.course_id 
        AND wca.writer_id = auth.uid()
        AND c.status IN ('draft', 'changes_requested')
    )
  );

-- Students can view lessons for published courses
CREATE POLICY "Students can view lessons for published courses" ON public.lessons
  FOR SELECT USING (
    get_current_user_role() = 'student' AND 
    EXISTS (
      SELECT 1 FROM public.courses c 
      WHERE c.id = lessons.course_id AND c.status = 'published'
    )
  );

-----------------------------------------------------------
-- CONTENT BLOCKS POLICIES
-----------------------------------------------------------
CREATE POLICY "Admins have full access to content blocks" ON public.content_blocks
  FOR ALL USING (get_current_user_role() = 'admin');

-- Writers can view and modify blocks for their assigned courses
CREATE POLICY "Writers can manage content blocks for assigned courses" ON public.content_blocks
  FOR ALL USING (
    get_current_user_role() = 'writer' AND 
    EXISTS (
      SELECT 1 FROM public.lessons l
      JOIN public.courses c ON l.course_id = c.id
      JOIN public.writer_course_assignments wca ON c.id = wca.course_id
      WHERE l.id = content_blocks.lesson_id 
        AND wca.writer_id = auth.uid()
    )
  )
  WITH CHECK (
    get_current_user_role() = 'writer' AND 
    EXISTS (
      SELECT 1 FROM public.lessons l
      JOIN public.courses c ON l.course_id = c.id
      JOIN public.writer_course_assignments wca ON c.id = wca.course_id
      WHERE l.id = content_blocks.lesson_id 
        AND wca.writer_id = auth.uid()
        AND c.status IN ('draft', 'changes_requested')
    )
  );

-- Students can view blocks for published courses
CREATE POLICY "Students can view blocks for published courses" ON public.content_blocks
  FOR SELECT USING (
    get_current_user_role() = 'student' AND 
    EXISTS (
      SELECT 1 FROM public.lessons l
      JOIN public.courses c ON l.course_id = c.id
      WHERE l.id = content_blocks.lesson_id AND c.status = 'published'
    )
  );

-----------------------------------------------------------
-- REVIEW COMMENTS POLICIES
-----------------------------------------------------------
CREATE POLICY "Admins have full access to review comments" ON public.review_comments
  FOR ALL USING (get_current_user_role() = 'admin');

-- Writers can read comments on their assigned courses
CREATE POLICY "Writers can view comments on their courses" ON public.review_comments
  FOR SELECT USING (
    get_current_user_role() = 'writer' AND 
    EXISTS (
      SELECT 1 FROM public.writer_course_assignments wca 
      WHERE wca.course_id = review_comments.course_id 
        AND wca.writer_id = auth.uid()
    )
  );
