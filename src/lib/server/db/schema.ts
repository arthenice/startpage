import { integer, sqliteTable, text, index } from 'drizzle-orm/sqlite-core';

export const bookmarkFolder = sqliteTable(
	'bookmark_folder',
	{
		id: text('id')
			.primaryKey()
			.$defaultFn(() => crypto.randomUUID()),
		name: text('name').notNull(),
		parentId: text('parent_id').references((): any => bookmarkFolder.id, {
			onDelete: 'cascade'
		}),
		position: integer('position').notNull().default(0),
		createdAt: integer('created_at', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date()),
		updatedAt: integer('updated_at', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(table) => ({
		parentIdx: index('bookmark_folder_parent_idx').on(table.parentId),
		positionIdx: index('bookmark_folder_position_idx').on(table.parentId, table.position)
	})
);

export const bookmark = sqliteTable(
	'bookmark',
	{
		id: text('id')
			.primaryKey()
			.$defaultFn(() => crypto.randomUUID()),
		title: text('title').notNull(),
		url: text('url').notNull(),
		folderId: text('folder_id')
			.notNull()
			.references((): any => bookmarkFolder.id, { onDelete: 'cascade' }),
		description: text('description'),
		icon: text('icon'),
		position: integer('position').notNull().default(0),
		createdAt: integer('created_at', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date()),
		updatedAt: integer('updated_at', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(table) => ({
		folderIdx: index('bookmark_folder_idx').on(table.folderId),
		positionIdx: index('bookmark_position_idx').on(table.folderId, table.position)
	})
);
