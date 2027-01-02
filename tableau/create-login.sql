-- Makes a read-only MySQL login for Tableau. Run it once, as root, on the "railway" database.
-- MySQL invents the password and prints it once: copy it from the "generated password" column.
-- The login cannot see names, emails, password hashes, admins or sign-ins, and cannot change anything.
-- To remove it: DROP USER 'tableau'@'%'; DROP VIEW User_Safe;
CREATE USER 'tableau'@'%' IDENTIFIED BY RANDOM PASSWORD REQUIRE SSL;
CREATE OR REPLACE VIEW User_Safe AS SELECT User_ID, User_Type, City, Registered_At FROM `User`;
GRANT SELECT ON User_Safe TO 'tableau'@'%';
GRANT SELECT ON Debater TO 'tableau'@'%';
GRANT SELECT ON Judge TO 'tableau'@'%';
GRANT SELECT ON Spar_Details TO 'tableau'@'%';
GRANT SELECT ON Spar_Booking TO 'tableau'@'%';
GRANT SELECT ON `Transaction` TO 'tableau'@'%';
GRANT SELECT ON Site_Visit TO 'tableau'@'%';
