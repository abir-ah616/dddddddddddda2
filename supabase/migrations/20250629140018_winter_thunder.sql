/*
  # Fix Author Statistics

  1. Functions
    - Update author statistics when story views change
    - Recalculate all author statistics
    - Update view increment functions to update author stats

  2. Triggers
    - Auto-update author stats when story views change
*/

-- Function to update author statistics
CREATE OR REPLACE FUNCTION update_author_statistics(author_uuid uuid)
RETURNS void AS $$
BEGIN
  UPDATE authors 
  SET 
    total_reads = (
      SELECT COALESCE(SUM(s.views), 0) 
      FROM stories s 
      WHERE s.author_id = author_uuid
    ),
    total_comments = (
      SELECT COALESCE(SUM(s.comments), 0) 
      FROM stories s 
      WHERE s.author_id = author_uuid
    ),
    story_count = (
      SELECT COUNT(*) 
      FROM stories s 
      WHERE s.author_id = author_uuid
    )
  WHERE id = author_uuid;
END;
$$ LANGUAGE plpgsql;

-- Function to update all author statistics
CREATE OR REPLACE FUNCTION update_all_author_statistics()
RETURNS void AS $$
BEGIN
  UPDATE authors 
  SET 
    total_reads = (
      SELECT COALESCE(SUM(s.views), 0) 
      FROM stories s 
      WHERE s.author_id = authors.id
    ),
    total_comments = (
      SELECT COALESCE(SUM(s.comments), 0) 
      FROM stories s 
      WHERE s.author_id = authors.id
    ),
    story_count = (
      SELECT COUNT(*) 
      FROM stories s 
      WHERE s.author_id = authors.id
    );
END;
$$ LANGUAGE plpgsql;

-- Updated function to increment story views and update author stats
CREATE OR REPLACE FUNCTION increment_story_views(story_id uuid)
RETURNS void AS $$
DECLARE
  story_author_id uuid;
BEGIN
  -- Increment story views
  UPDATE stories 
  SET views = views + 1 
  WHERE id = story_id
  RETURNING author_id INTO story_author_id;
  
  -- Update author statistics
  IF story_author_id IS NOT NULL THEN
    PERFORM update_author_statistics(story_author_id);
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Function to increment part views (keep existing functionality)
CREATE OR REPLACE FUNCTION increment_part_views(part_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE story_parts 
  SET views = views + 1 
  WHERE id = part_id;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update author stats when story views change
CREATE OR REPLACE FUNCTION trigger_update_author_stats()
RETURNS TRIGGER AS $$
BEGIN
  -- Update author stats when story views or comments change
  IF (OLD.views != NEW.views OR OLD.comments != NEW.comments) THEN
    PERFORM update_author_statistics(NEW.author_id);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS update_author_stats_on_story_change ON stories;

-- Create trigger for story updates
CREATE TRIGGER update_author_stats_on_story_change
  AFTER UPDATE ON stories
  FOR EACH ROW
  EXECUTE FUNCTION trigger_update_author_stats();

-- Recalculate all existing author statistics
SELECT update_all_author_statistics();