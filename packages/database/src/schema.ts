import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';

export const userRole = pgEnum('user_role', ['student', 'administrator']);
export const academicLevel = pgEnum('academic_level', [
  '100',
  '200',
  '300',
  '400',
  '500',
  'postgraduate',
  'other',
]);

export const users = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    email: text('email').notNull(),
    displayName: text('display_name'),
    role: userRole('role').notNull().default('student'),
    emailVerified: boolean('email_verified').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex('users_email_idx').on(table.email)],
);

export const institutions = pgTable('institutions', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  countryCode: text('country_code').notNull().default('NG'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const academicProfiles = pgTable(
  'academic_profiles',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    institutionId: uuid('institution_id').references(() => institutions.id, {
      onDelete: 'set null',
    }),
    faculty: text('faculty'),
    department: text('department'),
    programme: text('programme'),
    degree: text('degree'),
    level: academicLevel('level'),
    session: text('session'),
    semester: text('semester'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex('academic_profiles_user_idx').on(table.userId)],
);

export const courses = pgTable('courses', {
  id: uuid('id').defaultRandom().primaryKey(),
  code: text('code').notNull(),
  title: text('title').notNull(),
  creditUnits: integer('credit_units').notNull().default(0),
  lecturer: text('lecturer'),
  institutionId: uuid('institution_id').references(() => institutions.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const studentCourses = pgTable(
  'student_courses',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: uuid('course_id')
      .notNull()
      .references(() => courses.id, { onDelete: 'cascade' }),
    session: text('session').notNull(),
    semester: text('semester').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex('student_courses_unique_idx').on(
      table.userId,
      table.courseId,
      table.session,
      table.semester,
    ),
  ],
);
