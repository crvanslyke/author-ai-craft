-- Create leads table for email capture
CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert (public lead capture form)
CREATE POLICY "Anyone can submit their email" 
ON public.leads 
FOR INSERT 
WITH CHECK (true);

-- Create policy to prevent public reads (protect email list)
CREATE POLICY "Only service role can read leads" 
ON public.leads 
FOR SELECT 
USING (false);