/*
  Warnings:

  - A unique constraint covering the columns `[roomBookingId,userId]` on the table `RoomBookingVisitor` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "RoomBookingVisitor_roomBookingId_userId_key" ON "RoomBookingVisitor"("roomBookingId", "userId");
