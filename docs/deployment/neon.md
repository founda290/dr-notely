# Neon database

Dr Notely has a dedicated Neon project for development and future environments.

- **Project:** Dr Notely
- **Project ID:** `shiny-tooth-38576944`
- **Region:** `aws-us-west-2`
- **PostgreSQL:** 18
- **Default branch:** `main` (`br-small-rice-bfc9n48p`)
- **Database:** `dr_notely`

The initial Dr Notely schema migration is applied to the default `main` branch. It creates the `users`, `institutions`, `academic_profiles`, `courses`, and `student_courses` tables, along with the `academic_level` and `user_role` enums, foreign keys, and unique indexes. Do not commit a database password or connection string. Local development should receive `DATABASE_URL` through an approved secret store or an untracked `.env.local` file. The checked-in `.env.example` is documentation only.

Schema changes must be represented by versioned migration files, tested on a temporary Neon branch where practical, and then applied to the intended branch through the migration workflow.
