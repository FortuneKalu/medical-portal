import os
from flask import jsonify
from dotenv import load_dotenv
from supabase import create_client, Client
##Not sure what to do withthese
TEST_PATIENT_REQUEST = "SIGNINPATIENT"
TEST_DOCTOR_REQUEST = "SIGNINDOCTOR"

TEST_PATIENT_ID = 2
TEST_DOCTOR_ID = 1

##Table names Names
APPOINTMENTS = "Appointments"
DOCTOR = "Doctor"
PATIENT = "Patient"
MEDICAL_DOCS = "Medical Docs"
PATIENT = "Patient"

#ID COLUMN NAMESnames
PATIENT_ID = "Patient_ID"
DOCTOR_ID = "Doctor_ID"
PRIMARY_DOCTOR_ID = "Primary_Doctor_ID"

##patient Column Names
AGE = "Age"
DOB = "Date_of_Birth"
GENDER = "Gender"
RACE = "Race"
EMAIL = "Email"
PHARMACY = "Pharmacy"
ADDRESS = "Address"
USERNAME = "UserName"
FIRST_NAME = "First_Name"
LAST_NAME = "Last_Name"
MED_LIST = "Med_List"

class DataBaseHandler:
    def __init__(self):
        ##initilaizing the Supabase enviornment and importing the Keys so the website can be active
        load_dotenv()
        ##setting keys
        self.url: str = os.environ.get("SUPABASE_URL")
        self.key: str = os.environ.get("SUPABASE_KEY")
        self.supabase: Client = create_client(self.url, self.key)


    ##Creating the Getter Functions first this will be the backbone of the requests the system will run on.
    def getPatient(self, PatientID):
        ###Get data from the patient using their ID and create a patient object then return it
        ##patient will need data need a function that converts the object into a json or other object.
        print(PatientID)
        try:
            temp = self.supabase.table(PATIENT).select("*").eq(PATIENT_ID, PatientID).execute()
            data =  temp.data if hasattr(temp,"data") else temp
            return data
        except:
            return "ERROR"
    
    def getDoctorPatients(self, doctorID):
        try:
            temp = self.supabase.table(PATIENT).select("*").eq(PRIMARY_DOCTOR_ID, doctorID).execute()
            data =  temp.data if hasattr(temp,"data") else temp
            ##Should return a list of patients that are associated with the doctors ID
            return data
        except:
            return "ERROR"
        
    def getDoctor(self, DoctorID):
        ###Get data from the Doctor using their ID and create a patient object then return it
        ##patient will need data need a function that converts the object into a json or other object.
        try:
            temp = self.supabase.table(DOCTOR).select("*").eq(DOCTOR_ID, DoctorID).execute()
            data =  temp.data if hasattr(temp,"data") else temp
            return data
        except:
            return "ERROR"
    
    def doctorGetAppointment(self, ID):
        #This function should return a list of appointments in a json form when completed.=
        #The list of appointments will be based on the doctors ID
            try:
                temp = self.supabase.table(APPOINTMENTS).select("*").eq(DOCTOR_ID, ID).execute()
                data = temp.data if hasattr(temp,"data") else temp
                if data == None:
                    return "No information"
                return data
            except:
                ##will have to actually have some error data. This should only be called if something went wrong with the database connection
                return "ERROR"
        ## could return:
        ##1. Full list of appointmetns under the ID
        ##2. Somehow select a specific Appointment or specific appointments
    
    def patientGetAppointment(self, ID):
        #This function should return a list of appointments in a json form when completed.
        #The list of appointments will be based on the doctors ID
            try:
                temp = self.supabase.table(APPOINTMENTS).select("*").eq(PATIENT_ID, ID).execute()
                data = temp.data if hasattr(temp,"data") else temp
                if data == None:
                    return "No information"
                return data
            
            except:
                ##will have to actually have some error data. This should only be called if something went wrong with the database connection
                return "ERROR"

    def getMedDocs(self):
        ##must implement a python storage and create a call to it and sotre files. 
        pass
    
    
    ####creating the Database Update Functions
    def createPatient(self,PatientDataJson):
        try:
            ##This function really only needs to send the json object to supabase.
            ##So long as the keys are the same as the column names we just ahve to pass th whole thing to supabase and it will handled the rest

            ##Hi, fortune here. Apparently there was a problem with how the what type of data the response was.
            ## The respose is an APIResponse object so we need to make sure we are returning the data attribute of that object
            ## Also the APIResponse object has an error attribute that we can use to debug if something goes wrong
            
            response = self.supabase.table(PATIENT).upsert([PatientDataJson]).execute()
            ## Apparently, supabase python client expects a list of rows for upsert
            
            
            data= response.data if hasattr(response,"data") else response

            return {"data":data}
        except Exception as e:
            ##I was uisng this section for mostly bug fixing
            return {"error": f"Create Patient DBH.py error:str(e)"}
        
    
    ##may need to use this since i am using upsert willl come back to this later
    def UpdatePatient(self, *args):
        pass
    
    def createDoctor(self, DoctorDataJson):
        try:
            ##This function really only needs to send the json object to supabase.
            ##So long as the keys are the same as the column names we just ahve to pass th whole thing to supabase and it will handled the rest
             response = self.supabase.table(DOCTOR).upsert([DoctorDataJson]).execute()
             return {"supabaseResponse":response}
        except Exception as e:
            return {"error":str(e)}
    ##Same story as update Patient
    def updateDoctor(self, *args):
        pass
    
    def createAppointment(self, AppointmentData):
        try:
            ##This function should also work in essence the same as the other create functions
            ##it should take a json object descr3ibing an appointment and then post it to the website
            response = self.supabase.table(APPOINTMENTS).upsert([AppointmentData]).execute()
            ##this return function helps uderstand whats is happening on supabases side.
            return {"SupabaseResponse":"created"}
        except Exception as e:
            return {"error":str(e)}