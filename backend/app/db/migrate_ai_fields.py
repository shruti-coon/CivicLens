from sqlalchemy import inspect, text

from app.db.session import engine


NEW_COLUMNS = {
    "department": "VARCHAR(150)",
    "classification_confidence": "VARCHAR(30)",
    "priority_reason": "TEXT",
    "recommended_action": "TEXT"
}


def migrate_database():

    inspector = inspect(engine)

    existing_columns = {
        column["name"]
        for column in inspector.get_columns("complaints")
    }

    with engine.begin() as connection:

        for column_name, column_type in NEW_COLUMNS.items():

            if column_name not in existing_columns:

                connection.execute(
                    text(
                        f"ALTER TABLE complaints "
                        f"ADD COLUMN {column_name} {column_type}"
                    )
                )

                print(f"Added column: {column_name}")

            else:
                print(f"Already exists: {column_name}")

    print("\nCivicLens AI database migration completed!")


if __name__ == "__main__":
    migrate_database()