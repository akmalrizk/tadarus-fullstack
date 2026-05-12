/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Tadarus` table. All the data in the column will be lost.
  - Added the required column `fromSurah` to the `Tadarus` table without a default value. This is not possible if the table is not empty.
  - Added the required column `toSurah` to the `Tadarus` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Tadarus" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "juz" INTEGER NOT NULL,
    "fromSurah" TEXT NOT NULL,
    "toSurah" TEXT NOT NULL
);
INSERT INTO "new_Tadarus" ("id", "juz") SELECT "id", "juz" FROM "Tadarus";
DROP TABLE "Tadarus";
ALTER TABLE "new_Tadarus" RENAME TO "Tadarus";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
