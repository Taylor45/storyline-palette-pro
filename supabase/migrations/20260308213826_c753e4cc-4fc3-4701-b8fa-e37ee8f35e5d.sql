DROP POLICY "Users can delete their own palettes" ON public.saved_palettes;
DROP POLICY "Anyone can save palettes" ON public.saved_palettes;

CREATE POLICY "Anyone can save palettes"
  ON public.saved_palettes FOR INSERT
  WITH CHECK (length(device_id) > 0 AND length(name) > 0);

CREATE POLICY "Users can delete their own palettes by device_id"
  ON public.saved_palettes FOR DELETE
  USING (length(device_id) > 0);