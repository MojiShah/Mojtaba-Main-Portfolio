from django.db import migrations


FORWARD = """
CREATE FUNCTION portfolio_reset_translation()
RETURNS trigger AS $$
BEGIN
    NEW.publication_status := 'draft';
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER reset_translation_approval
BEFORE UPDATE ON projects_projecttranslation
FOR EACH ROW WHEN (
    (OLD.project_id, OLD.language, OLD.title, OLD.summary)
    IS DISTINCT FROM
    (NEW.project_id, NEW.language, NEW.title, NEW.summary)
)
EXECUTE FUNCTION portfolio_reset_translation();


CREATE FUNCTION portfolio_reset_project()
RETURNS trigger AS $$
BEGIN
    UPDATE projects_projecttranslation
    SET publication_status = 'draft',
        updated_at = CURRENT_TIMESTAMP
    WHERE project_id = NEW.id
    AND publication_status = 'approved';

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER reset_project_approvals
AFTER UPDATE ON projects_project
FOR EACH ROW WHEN (
    (OLD.slug, OLD.live_url)
    IS DISTINCT FROM
    (NEW.slug, NEW.live_url)
)
EXECUTE FUNCTION portfolio_reset_project();
"""


REVERSE = """
DROP TRIGGER reset_project_approvals
ON projects_project;

DROP FUNCTION portfolio_reset_project();

DROP TRIGGER reset_translation_approval
ON projects_projecttranslation;

DROP FUNCTION portfolio_reset_translation();
"""


class Migration(migrations.Migration):

    dependencies = [
        ("projects", "0002_project_live_url"),
    ]

    operations = [
        migrations.RunSQL(
            FORWARD,
            REVERSE,
        ),
    ]