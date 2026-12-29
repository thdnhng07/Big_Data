-- The 7 tables of the ERD, in its column order, plus Admin and Session (not in the ERD). For MySQL 8.4 or newer.
-- "User" and "Transaction" are quoted so that nobody reads them as SQL words.
SET SESSION sql_mode = CONCAT(@@sql_mode, ',ANSI_QUOTES');

-- as_cs: "Đ" and "D", or "a" and "A", are different values. The columns marked as_ci ignore upper and lower case only.
CREATE TABLE "User" (
  User_ID       VARCHAR(20)  PRIMARY KEY,
  Full_Name     VARCHAR(100) NOT NULL,
  Username      VARCHAR(100) COLLATE utf8mb4_0900_as_ci NOT NULL UNIQUE,
  Email         VARCHAR(254) COLLATE utf8mb4_0900_as_ci NOT NULL UNIQUE,
  Password_Hash VARCHAR(255) NOT NULL,
  User_Type     VARCHAR(20)  NOT NULL CHECK (User_Type IN ('Debater', 'Judge')),
  City          VARCHAR(100) NOT NULL,
  Registered_At DATETIME     NOT NULL
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

CREATE TABLE Debater (
  Debater_ID        VARCHAR(20) PRIMARY KEY,
  Institution_Level VARCHAR(50) NOT NULL,
  Current_Balance   INT         NOT NULL DEFAULT 0 CHECK (Current_Balance >= 0),
  Experience_Level  VARCHAR(50) NOT NULL,
  Signup_Channel    VARCHAR(50) NOT NULL,
  FOREIGN KEY (Debater_ID) REFERENCES "User" (User_ID)
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

CREATE TABLE Judge (
  Judge_ID         VARCHAR(20) PRIMARY KEY,
  Judge_Level      VARCHAR(50) NOT NULL,
  Years_Experience INT         NOT NULL CHECK (Years_Experience >= 0),
  FOREIGN KEY (Judge_ID) REFERENCES "User" (User_ID)
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

CREATE TABLE Spar_Details (
  Spar_ID       VARCHAR(20) PRIMARY KEY,
  Spar_Status   VARCHAR(20) CHECK (Spar_Status IN ('Confirmed', 'Cancelled')), -- empty while the spar is open
  Fee_Mode      VARCHAR(20) NOT NULL,
  Start_Time    DATETIME    NOT NULL,
  End_Time      DATETIME    NOT NULL,
  Fee_Coins     INT         NOT NULL,
  Language      VARCHAR(50) NOT NULL,
  Motion_Type   VARCHAR(50) NOT NULL,
  Motion_Topic  VARCHAR(50) NOT NULL,
  Confirmed_At  DATETIME,
  Cancel_Reason VARCHAR(50)
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

CREATE TABLE Spar_Booking (
  Booking_ID        VARCHAR(20) PRIMARY KEY,
  Spar_ID           VARCHAR(20) NOT NULL,
  Judge_ID          VARCHAR(20),
  Debater_ID        VARCHAR(20),
  Is_Host           TINYINT     NOT NULL CHECK (Is_Host IN (0, 1)),
  Booking_Status    VARCHAR(20) NOT NULL,
  Created_At        DATETIME    NOT NULL,
  Join_Method       VARCHAR(50),
  Team_Side         VARCHAR(20),
  Speaker_Position  INT,
  Attendance_Status VARCHAR(20),
  FOREIGN KEY (Spar_ID) REFERENCES Spar_Details (Spar_ID),
  FOREIGN KEY (Judge_ID) REFERENCES Judge (Judge_ID),
  FOREIGN KEY (Debater_ID) REFERENCES Debater (Debater_ID),
  CHECK ((Judge_ID IS NULL) <> (Debater_ID IS NULL)),
  UNIQUE (Spar_ID, Debater_ID),
  UNIQUE (Spar_ID, Judge_ID),
  -- These two only count some rows: the others give NULL, and NULLs never clash.
  UNIQUE one_seat_each (Spar_ID, (CASE WHEN Booking_Status = 'Accepted' THEN Team_Side END), (CASE WHEN Booking_Status = 'Accepted' THEN Speaker_Position END)),
  -- At most one host. "At least one" cannot be a constraint, so the import checks it.
  UNIQUE one_host ((CASE WHEN Is_Host = 1 THEN Spar_ID END))
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

CREATE TABLE "Transaction" (
  Transaction_ID    VARCHAR(20) PRIMARY KEY,
  Debater_ID        VARCHAR(20) NOT NULL,
  Spar_ID           VARCHAR(20),
  Transaction_Type  VARCHAR(20) NOT NULL,
  Amount            INT         NOT NULL,
  Current_Balance   INT         NOT NULL,
  Timestamp         DATETIME    NOT NULL,
  Amount_VND        INT,
  Payment_Method    VARCHAR(50),
  Payment_Reference VARCHAR(100),
  FOREIGN KEY (Debater_ID) REFERENCES Debater (Debater_ID),
  FOREIGN KEY (Spar_ID) REFERENCES Spar_Details (Spar_ID)
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

CREATE TABLE Site_Visit (
  Visit_ID         INT         PRIMARY KEY,
  Visitor_ID       VARCHAR(50) NOT NULL,
  User_ID          VARCHAR(20),
  Visit_Start      DATETIME    NOT NULL,
  Last_Activity_At DATETIME    NOT NULL,
  Device_Type      VARCHAR(50) NOT NULL,
  FOREIGN KEY (User_ID) REFERENCES "User" (User_ID)
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

CREATE TABLE Admin (
  Username      VARCHAR(100) COLLATE utf8mb4_0900_as_ci PRIMARY KEY,
  Password_Hash VARCHAR(255) NOT NULL
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

-- Who is signed in. Holds a hash of the browser's token, never the token. One of User_ID and Admin_Username is filled.
CREATE TABLE Session (
  Token_Hash     CHAR(64) PRIMARY KEY,
  User_ID        VARCHAR(20),
  Admin_Username VARCHAR(100) COLLATE utf8mb4_0900_as_ci,
  Expires_At     DATETIME NOT NULL,
  FOREIGN KEY (User_ID) REFERENCES "User" (User_ID) ON DELETE CASCADE,
  FOREIGN KEY (Admin_Username) REFERENCES Admin (Username) ON DELETE CASCADE
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_as_cs;

-- A user is a Debater or a Judge, never both, and User_Type says which.
DELIMITER //
CREATE TRIGGER debater_type BEFORE INSERT ON Debater FOR EACH ROW
IF (SELECT User_Type FROM "User" WHERE User_ID = NEW.Debater_ID) = 'Judge' THEN
  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'this user is a Judge';
END IF//
CREATE TRIGGER judge_type BEFORE INSERT ON Judge FOR EACH ROW
IF (SELECT User_Type FROM "User" WHERE User_ID = NEW.Judge_ID) = 'Debater' THEN
  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'this user is a Debater';
END IF//
CREATE TRIGGER user_type_fixed BEFORE UPDATE ON "User" FOR EACH ROW
IF NEW.User_Type <> OLD.User_Type THEN
  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'User_Type cannot change';
END IF//
DELIMITER ;
