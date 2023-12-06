-- CreateTable
CREATE TABLE "RoomBookingVisitor" (
    "id" TEXT NOT NULL,
    "roomBookingId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "RoomBookingVisitor_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "RoomBookingVisitor" ADD CONSTRAINT "RoomBookingVisitor_roomBookingId_fkey" FOREIGN KEY ("roomBookingId") REFERENCES "RoomBooking"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoomBookingVisitor" ADD CONSTRAINT "RoomBookingVisitor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
