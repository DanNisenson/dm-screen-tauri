SELECT md.* FROM monster_details AS md
WHERE (:name_filter IS NULL OR md.name LIKE :name_filter)
LIMIT :limit;
