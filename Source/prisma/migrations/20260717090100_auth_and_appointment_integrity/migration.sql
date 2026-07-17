-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email" ASC);

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_doctor_id_appointment_date_key" ON "Appointment"("doctor_id" ASC, "appointment_date" ASC);
