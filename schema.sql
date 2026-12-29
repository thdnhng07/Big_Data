-- The 7 tables of the ERD, in its column order, plus Admin and Session (not in the ERD).
-- Times are text: YYYY-MM-DD HH:MM:SS. "User" and "Transaction" are quoted because SQL reserves them.

CREATE TABLE "User" (
  User_ID       TEXT PRIMARY KEY,
  Full_Name     TEXT NOT NULL,
  Username      TEXT NOT NULL UNIQUE COLLATE NOCASE,
  Email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  Password_Hash TEXT NOT NULL,
  User_Type     TEXT NOT NULL CHECK (User_Type IN ('Debater', 'Judge')),
  City          TEXT NOT NULL,
  Registered_At TEXT NOT NULL
);

CREATE TABLE Debater (
  Debater_ID        TEXT PRIMARY KEY REFERENCES "User" (User_ID),
  Institution_Level TEXT NOT NULL,
  Current_Balance   INTEGER NOT NULL DEFAULT 0 CHECK (Current_Balance >= 0),
  Experience_Level  TEXT NOT NULL,
  Signup_Channel    TEXT NOT NULL
);

CREATE TABLE Judge (
  Judge_ID         TEXT PRIMARY KEY REFERENCES "User" (User_ID),
  Judge_Level      TEXT NOT NULL,
  Years_Experience INTEGER NOT NULL CHECK (Years_Experience >= 0)
);

-- A user is a Debater or a Judge, never both, and User_Type says which.
CREATE TRIGGER debater_type BEFORE INSERT ON Debater
WHEN (SELECT User_Type FROM "User" WHERE User_ID = NEW.Debater_ID) = 'Judge'
BEGIN SELECT RAISE(ABORT, 'this user is a Judge'); END;
CREATE TRIGGER judge_type BEFORE INSERT ON Judge
WHEN (SELECT User_Type FROM "User" WHERE User_ID = NEW.Judge_ID) = 'Debater'
BEGIN SELECT RAISE(ABORT, 'this user is a Debater'); END;
CREATE TRIGGER user_type_fixed BEFORE UPDATE OF User_Type ON "User"
WHEN NEW.User_Type <> OLD.User_Type
BEGIN SELECT RAISE(ABORT, 'User_Type cannot change'); END;

CREATE TABLE Spar_Details (
  Spar_ID       TEXT PRIMARY KEY,
  Spar_Status   TEXT CHECK (Spar_Status IN ('Confirmed', 'Cancelled')), -- empty while the spar is open
  Fee_Mode      TEXT NOT NULL,
  Start_Time    TEXT NOT NULL,
  End_Time      TEXT NOT NULL,
  Fee_Coins     INTEGER NOT NULL,
  Language      TEXT NOT NULL,
  Motion_Type   TEXT NOT NULL,
  Motion_Topic  TEXT NOT NULL,
  Confirmed_At  TEXT,
  Cancel_Reason TEXT
);

CREATE TABLE Spar_Booking (
  Booking_ID        TEXT PRIMARY KEY,
  Spar_ID           TEXT NOT NULL REFERENCES Spar_Details (Spar_ID),
  Judge_ID          TEXT REFERENCES Judge (Judge_ID),
  Debater_ID        TEXT REFERENCES Debater (Debater_ID),
  Is_Host           INTEGER NOT NULL CHECK (Is_Host IN (0, 1)),
  Booking_Status    TEXT NOT NULL,
  Created_At        TEXT NOT NULL,
  Join_Method       TEXT,
  Team_Side         TEXT,
  Speaker_Position  INTEGER,
  Attendance_Status TEXT,
  CHECK ((Judge_ID IS NULL) <> (Debater_ID IS NULL)),
  UNIQUE (Spar_ID, Debater_ID),
  UNIQUE (Spar_ID, Judge_ID)
);
CREATE UNIQUE INDEX one_seat_each ON Spar_Booking (Spar_ID, Team_Side, Speaker_Position) WHERE Booking_Status = 'Accepted';
-- At most one host. "At least one" cannot be a constraint, so the import checks it.
CREATE UNIQUE INDEX one_host ON Spar_Booking (Spar_ID) WHERE Is_Host = 1;
-- For finding a person's bookings. server.py adds these two to older databases.
CREATE INDEX bookings_by_debater ON Spar_Booking (Debater_ID);
CREATE INDEX bookings_by_judge ON Spar_Booking (Judge_ID);

CREATE TABLE "Transaction" (
  Transaction_ID    TEXT PRIMARY KEY,
  Debater_ID        TEXT NOT NULL REFERENCES Debater (Debater_ID),
  Spar_ID           TEXT REFERENCES Spar_Details (Spar_ID),
  Transaction_Type  TEXT NOT NULL,
  Amount            INTEGER NOT NULL,
  Current_Balance   INTEGER NOT NULL,
  Timestamp         TEXT NOT NULL,
  Amount_VND        INTEGER,
  Payment_Method    TEXT,
  Payment_Reference TEXT
);

CREATE TABLE Site_Visit (
  Visit_ID         INTEGER PRIMARY KEY,
  Visitor_ID       TEXT NOT NULL,
  User_ID          TEXT REFERENCES "User" (User_ID),
  Visit_Start      TEXT NOT NULL,
  Last_Activity_At TEXT NOT NULL,
  Device_Type      TEXT NOT NULL
);

CREATE TABLE Admin (
  Username      TEXT PRIMARY KEY COLLATE NOCASE,
  Password_Hash TEXT NOT NULL
);

-- Who is signed in. Holds a hash of the browser's token, never the token.
CREATE TABLE Session (
  Token_Hash     TEXT PRIMARY KEY,
  User_ID        TEXT REFERENCES "User" (User_ID) ON DELETE CASCADE,
  Admin_Username TEXT COLLATE NOCASE REFERENCES Admin (Username) ON DELETE CASCADE,
  Expires_At     TEXT NOT NULL,
  CHECK ((User_ID IS NULL) <> (Admin_Username IS NULL))
);
