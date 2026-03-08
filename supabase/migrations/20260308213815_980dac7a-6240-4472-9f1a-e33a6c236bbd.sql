CREATE TABLE public.saved_palettes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  base_color TEXT NOT NULL,
  dark_mode BOOLEAN NOT NULL DEFAULT false,
  colors JSONB NOT NULL,
  device_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.saved_palettes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view saved palettes"
  ON public.saved_palettes FOR SELECT
  USING (true);

CREATE POLICY "Anyone can save palettes"
  ON public.saved_palettes FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can delete their own palettes"
  ON public.saved_palettes FOR DELETE
  USING (true);

CREATE INDEX idx_saved_palettes_device_id ON public.saved_palettes(device_id);