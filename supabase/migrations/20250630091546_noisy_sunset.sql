/*
  # Add Featured Authors Feature

  1. Schema Changes
    - Add `is_featured` column to authors table
    - Add constraint to limit featured authors to 8
    - Add constraint to limit featured stories to 8

  2. Functions
    - Function to check featured limits
    - Trigger to enforce limits
*/

-- Add is_featured column to authors table
ALTER TABLE authors ADD COLUMN IF NOT EXISTS is_featured boolean DEFAULT false;

-- Create function to check featured authors limit
CREATE OR REPLACE FUNCTION check_featured_authors_limit()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.is_featured = true THEN
    -- Check if we already have 8 featured authors
    IF (SELECT COUNT(*) FROM authors WHERE is_featured = true AND id != NEW.id) >= 8 THEN
      RAISE EXCEPTION 'Cannot have more than 8 featured authors';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create function to check featured stories limit
CREATE OR REPLACE FUNCTION check_featured_stories_limit()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.is_featured = true THEN
    -- Check if we already have 8 featured stories
    IF (SELECT COUNT(*) FROM stories WHERE is_featured = true AND id != NEW.id) >= 8 THEN
      RAISE EXCEPTION 'Cannot have more than 8 featured stories';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to enforce limits
DROP TRIGGER IF EXISTS check_featured_authors_limit_trigger ON authors;
CREATE TRIGGER check_featured_authors_limit_trigger
  BEFORE INSERT OR UPDATE ON authors
  FOR EACH ROW
  EXECUTE FUNCTION check_featured_authors_limit();

DROP TRIGGER IF EXISTS check_featured_stories_limit_trigger ON stories;
CREATE TRIGGER check_featured_stories_limit_trigger
  BEFORE INSERT OR UPDATE ON stories
  FOR EACH ROW
  EXECUTE FUNCTION check_featured_stories_limit();