from flask import Flask, request, jsonify
from flask_cors import CORS
from DataBaseHandler import DataBaseHandler

# ------------------------------------------------------------
# App setup
# ------------------------------------------------------------
app = Flask(__name__)

# Allow React dev server to call this API
CORS(app)

# Single global database handler instance
Handler = DataBaseHandler()


@app.route("/")
def home():
    return "Server Up and running!"


# ------------------------------------------------------------
# PATIENT ROUTES
# ------------------------------------------------------------

@app.route("/getPatient", methods=["GET"])
def getPatientData():
    """
    GET /getPatient?Patient_ID=2
    Returns patient data for the given Patient_ID using Handler.getPatient
    """
    try:
        patient_id_raw = request.args.get("Patient_ID")
        if not patient_id_raw:
            return jsonify({"error": "Patient_ID query parameter is required"}), 400

        try:
            patient_id = int(patient_id_raw)
        
        except ValueError:
            return jsonify({"error": "Patient_ID must be an integer"}), 400

        info = Handler.getPatient(patient_id)
        return jsonify(info), 200
    except Exception as e:
        print("ERROR in /getPatient:", e)
        return jsonify({"error": "something went wrong", "detail": str(e)}), 500


@app.route("/getAppointmentPatient", methods=["GET"])
def getPatientAppointment():
    """
    GET /getAppointmentPatient?Patient_ID=2
    Returns list of appointments for the given patient using Handler.patientGetAppointment
    """
    try:
        patient_id_raw = request.args.get("Patient_ID")
        if not patient_id_raw:
            return jsonify({"error": "Patient_ID query parameter is required"}), 400

        try:
            patient_id = int(patient_id_raw)
        
        except ValueError:
            return jsonify({"error": "Patient_ID must be an integer"}), 400

        info = Handler.patientGetAppointment(patient_id)
        return jsonify(info), 200
    except Exception as e:
        print("ERROR in /getAppointmentPatient:", e)
        return jsonify({"error": "something went wrong", "detail": str(e)}), 500


@app.route("/createPatient", methods=["POST"])
def createPatient():
    """
    POST /createPatient
    JSON body should match what Handler.createPatient expects.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "JSON body required"}), 400

        result = Handler.createPatient(data)
        status = 201 if not isinstance(result, dict) or "error" not in result else 500
        return jsonify(result), status
    except Exception as e:
        print("ERROR in /createPatient:", e)
        return jsonify({"error": "something went wrong", "detail": str(e)}), 500


# ------------------------------------------------------------
# DOCTOR ROUTES
# ------------------------------------------------------------

@app.route("/getDoctor", methods=["GET"])
def getDoctorData():
    """
    GET /getDoctor?Doctor_ID=1
    Returns doctor data for the given Doctor_ID using Handler.getDoctor
    """
    try:
        
        doctor_id_raw = request.args.get("Doctor_ID")
        if not doctor_id_raw:
            return jsonify({"error": "Doctor_ID query parameter is required"}), 400

        try:
            doctor_id = int(doctor_id_raw)
           
        except ValueError:
            return jsonify({"error": "Doctor_ID must be an integer"}), 400

        info = Handler.getDoctor(doctor_id)
        return jsonify(info), 200
    except Exception as e:
        print("ERROR in /getDoctor:", e)
        return jsonify({"error": "something went wrong", "detail": str(e)}), 500


@app.route("/getAppointmentDR", methods=["GET"])
def getDoctorAppointment():
    """
    GET /getAppointmentDR?Doctor_ID=1
    Returns list of appointments for the given doctor using Handler.doctorGetAppointment
    """
    try:
        

        doctor_id_raw = request.args.get("Doctor_ID")
        if not doctor_id_raw:
            return jsonify({"error": "Doctor_ID query parameter is required"}), 400

        try:
            doctor_id = int(doctor_id_raw)
          
        except ValueError:
            return jsonify({"error": "Doctor_ID must be an integer"}), 400

        info = Handler.doctorGetAppointment(doctor_id)
        return jsonify(info), 200
    except Exception as e:
        print("ERROR in /getAppointmentDR:", e)
        return jsonify({"error": "something went wrong", "detail": str(e)}), 500


@app.route("/createDoctor", methods=["POST"])
def createDoctor():
    """
    POST /createDoctor
    JSON body should match what Handler.createDoctor expects.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "JSON body required"}), 400

        result = Handler.createDoctor(data)
        status = 201 if not isinstance(result, dict) or "error" not in result else 500
        return jsonify(result), status
    except Exception as e:
        print("ERROR in /createDoctor:", e)
        return jsonify({"error": "something went wrong", "detail": str(e)}), 500


# ------------------------------------------------------------
# APPOINTMENT CREATION
# ------------------------------------------------------------

@app.route("/createAppointment", methods=["POST"])
def createAppointment():
    """
    POST /createAppointment
    JSON body should match what Handler.createAppointment expects.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "JSON body required"}), 400

        result = Handler.createAppointment(data)
        status = 201 if not isinstance(result, dict) or "error" not in result else 500
        return jsonify(result), status
    except Exception as e:
        print("ERROR in /createAppointment:", e)
        return jsonify({"error": "something went wrong", "detail": str(e)}), 500


# ------------------------------------------------------------
# MAIN
# ------------------------------------------------------------

if __name__ == "__main__":
    # debug=True for development so you can see errors and auto-reload
    app.run(host="127.0.0.1", port=5000, debug=True)
