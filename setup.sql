-- Create books table
CREATE TABLE public.books (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  author text NOT NULL,
  rating integer NOT NULL DEFAULT 0,
  memo text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up Row Level Security (RLS)
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since there is no authentication currently)
CREATE POLICY "Allow anonymous read access" ON public.books FOR SELECT TO anon USING (true);
CREATE POLICY "Allow anonymous insert access" ON public.books FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow anonymous update access" ON public.books FOR UPDATE TO anon USING (true);
CREATE POLICY "Allow anonymous delete access" ON public.books FOR DELETE TO anon USING (true);
