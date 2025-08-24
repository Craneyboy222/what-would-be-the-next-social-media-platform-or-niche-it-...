/* Constraints migration */
ALTER TABLE follows ADD CONSTRAINT unique_follow UNIQUE (follower_id, followee_id);
ALTER TABLE likes ADD CONSTRAINT unique_like UNIQUE (post_id, user_id);
ALTER TABLE messages ADD CONSTRAINT check_non_empty_content CHECK (length(trim(content)) > 0);
ALTER TABLE posts ADD CONSTRAINT check_non_empty_content CHECK (length(trim(content)) > 0);
ALTER TABLE comments ADD CONSTRAINT check_non_empty_content CHECK (length(trim(content)) > 0);