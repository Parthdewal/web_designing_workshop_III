
import { useEffect, useState } from "react";
import axios from "axios";
import {
  LayoutDashboard, Users, GraduationCap, CalendarCheck,
  BriefcaseBusiness, Search, Plus, Pencil, Trash2,
  X, BookOpen, TrendingUp, Award, Menu
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5001/api/students";

const emptyForm = {
  fullName: "",
  email: "",
  studentId: "",
  rollNumber: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  department: "Computer Science",
  course: "B.Tech",
  semester: "3",
  section: "A",
  batch: "2025-2029",
  cgpa: "0",
  backlogs: "0",
  totalClasses: "0",
  attendedClasses: "0",
  skills: "",
  certifications: "",
  internshipExperience: "",
  placementStatus: "Preparing",
  companyName: "",
  package: "0"
};

function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({});
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [studentResponse, statsResponse] = await Promise.all([
        axios.get(API),
        axios.get(`${API}/stats/overview`)
      ]);

      setStudents(studentResponse.data);
      setStats(statsResponse.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load data. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm(previous => ({ ...previous, [name]: value }));
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setActivePage("Students");
  };

  const openEditForm = (student) => {
    setForm({
      ...emptyForm,
      ...student,
      dateOfBirth: student.dateOfBirth
        ? String(student.dateOfBirth).slice(0, 10)
        : "",
      totalClasses: String(student.totalClasses ?? 0),
      attendedClasses: String(student.attendedClasses ?? 0),
      skills: (student.skills || []).join(", "),
      certifications: (student.certifications || []).join(", "),
      cgpa: String(student.cgpa ?? 0),
      backlogs: String(student.backlogs ?? 0),
      package: String(student.package ?? 0)
    });

    setEditingId(student._id);
    setShowForm(true);
    setActivePage("Students");
  };

  const saveStudent = async (e) => {
    e.preventDefault();

    const totalClasses = Number(form.totalClasses);
    const attendedClasses = Number(form.attendedClasses);

    if (attendedClasses > totalClasses) {
      setError("Attended classes cannot exceed total classes.");
      return;
    }

    const attendance = totalClasses
      ? Number(((attendedClasses / totalClasses) * 100).toFixed(2))
      : 0;

    const payload = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      studentId: form.studentId.trim(),
      rollNumber: form.rollNumber.trim(),
      phone: form.phone.trim(),
      dateOfBirth: form.dateOfBirth || undefined,
      gender: form.gender,
      address: form.address,
      department: form.department,
      course: form.course,
      semester: Number(form.semester),
      section: form.section,
      batch: form.batch,
      cgpa: Number(form.cgpa),
      backlogs: Number(form.backlogs),
      attendance,
      totalClasses,
      attendedClasses,
      skills: form.skills.split(",").map(s => s.trim()).filter(Boolean),
      certifications: form.certifications.split(",").map(s => s.trim()).filter(Boolean),
      internshipExperience: form.internshipExperience,
      placementStatus: form.placementStatus,
      companyName: form.companyName,
      package: Number(form.package)
    };

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, payload);
      } else {
        await axios.post(API, payload);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save student. Please check the entered details."
      );
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student record permanently?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete student.");
    }
  };

  const attendancePercent = (student) => {
    if (student.totalClasses !== undefined) {
      return Number(student.attendance ?? 0);
    }

    const total = student.attendance?.totalClasses || 0;
    const attended = student.attendance?.attendedClasses || 0;

    return total ? Math.round((attended / total) * 100) : 0;
  };

  const filteredStudents = students.filter(student => {
    const query = search.toLowerCase();

    const matchesSearch = [
      student.fullName,
      student.email,
      student.rollNumber,
      student.studentId
    ].some(value => (value || "").toLowerCase().includes(query));

    return (
      matchesSearch &&
      (department === "All" || student.department === department) &&
      (semester === "All" || String(student.semester) === semester)
    );
  });

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Academics", icon: GraduationCap },
    { name: "Attendance", icon: CalendarCheck },
    { name: "Placements", icon: BriefcaseBusiness }
  ];

  const departments = [
    ...new Set(students.map(s => s.department).filter(Boolean))
  ];

  const departmentStats = students.reduce((result, student) => {
    const name = student.department || "Other";
    result[name] = (result[name] || 0) + 1;
    return result;
  }, {});

  const downloadCSV = () => {
    const headers = [
      "Student ID", "Roll Number", "Name", "Email",
      "Department", "Course", "Semester", "CGPA",
      "Attendance", "Backlogs", "Placement Status"
    ];

    const rows = filteredStudents.map(s => [
      s.studentId,
      s.rollNumber,
      s.fullName,
      s.email,
      s.department,
      s.course,
      s.semester,
      s.cgpa,
      `${attendancePercent(s)}%`,
      s.backlogs,
      s.placementStatus
    ]);

    const csv = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const link = document.createElement("a");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );

    link.href = url;
    link.download = "campusiq-student-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const pageTitle = activePage === "Dashboard" ? "Overview" : activePage;

  return (
    <div className="erp-layout">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>
          <div>
            <strong>CampusIQ</strong>
            <span>STUDENT ERP</span>
          </div>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          {navItems.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.name);
                  setShowForm(false);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>College Management</span>
          </div>
        </div>
      </aside>

      <main className="erp-main">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>

          <div>
            <span className="breadcrumb">CampusIQ /</span>{" "}
            <strong>{pageTitle}</strong>
          </div>

          <div className="topbar-right">
            <span className="system-status">● System Online</span>
          </div>
        </header>

        <div className="page-content">
          {error && (
            <div className="error-banner">
              {error}
              <button onClick={() => setError("")}>
                <X size={16} />
              </button>
            </div>
          )}

          {activePage === "Dashboard" && (
            <>
              <div className="welcome-row">
                <div>
                  <p className="eyebrow">COLLEGE MANAGEMENT</p>
                  <h1>Dashboard Overview</h1>
                  <p>
                    Welcome back, Administrator. Here's your institution's snapshot.
                  </p>
                </div>

                <button className="primary-btn" onClick={openAddForm}>
                  <Plus size={17} /> Add Student
                </button>
              </div>

              <div className="stat-grid">
                <StatCard
                  icon={Users}
                  label="Total Students"
                  value={stats.totalStudents ?? students.length}
                  color="blue"
                  note="Registered students"
                />

                <StatCard
                  icon={TrendingUp}
                  label="Average CGPA"
                  value={stats.averageCGPA ?? "0.00"}
                  color="purple"
                  note="Institution average"
                />

                <StatCard
                  icon={CalendarCheck}
                  label="Avg. Attendance"
                  value={`${stats.averageAttendance ?? 0}%`}
                  color="green"
                  note="Across all students"
                />

                <StatCard
                  icon={Award}
                  label="Students Placed"
                  value={stats.placedStudents ?? 0}
                  color="orange"
                  note="Placement completed"
                />
              </div>

              <div className="dashboard-grid">
                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Recent Students</h2>
                      <p>Latest registered student records</p>
                    </div>
                    <button
                      className="text-btn"
                      onClick={() => setActivePage("Students")}
                    >
                      View all →
                    </button>
                  </div>

                  <StudentTable
                    students={students.slice(0, 5)}
                    onEdit={openEditForm}
                    onDelete={deleteStudent}
                    attendancePercent={attendancePercent}
                    compact
                  />
                </section>

                <section className="panel placement-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Placement Overview</h2>
                      <p>Student career readiness</p>
                    </div>
                    <BriefcaseBusiness size={21} />
                  </div>

                  <div className="placement-number">
                    {stats.placedStudents ?? 0}
                    <span> placed students</span>
                  </div>

                  <div className="placement-track">
                    <div
                      style={{
                        width: `${students.length
                          ? ((stats.placedStudents || 0) / students.length) * 100
                          : 0}%`
                      }}
                    />
                  </div>

                  <div className="placement-legend">
                    <span>Placed</span>
                    <strong>{stats.placedStudents ?? 0}</strong>
                  </div>

                  <div className="placement-legend">
                    <span>Preparing</span>
                    <strong>{stats.preparingStudents ?? 0}</strong>
                  </div>

                  <div className="placement-legend">
                    <span>Eligible</span>
                    <strong>{stats.eligibleStudents ?? 0}</strong>
                  </div>
                </section>
              </div>

              <section className="panel department-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Department Distribution</h2>
                    <p>Students registered by department</p>
                  </div>
                </div>

                {Object.keys(departmentStats).length ? (
                  Object.entries(departmentStats).map(([name, count]) => (
                    <div className="department-row" key={name}>
                      <span>{name}</span>
                      <div className="department-bar">
                        <div
                          style={{
                            width: `${students.length
                              ? (count / students.length) * 100
                              : 0}%`
                          }}
                        />
                      </div>
                      <strong>{count}</strong>
                    </div>
                  ))
                ) : (
                  <p className="empty-state">
                    No department data available yet.
                  </p>
                )}
              </section>
            </>
          )}

          {activePage === "Students" && (
            <>
              <div className="welcome-row">
                <div>
                  <p className="eyebrow">STUDENT DIRECTORY</p>
                  <h1>Student Management</h1>
                  <p>Manage student profiles and college information.</p>
                </div>

                <button className="primary-btn" onClick={openAddForm}>
                  <Plus size={17} /> Add Student
                </button>
              </div>

              {showForm && (
                <section className="panel student-form-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>
                        {editingId ? "Edit Student Profile" : "Register New Student"}
                      </h2>
                      <p>Enter personal, academic and placement information</p>
                    </div>

                    <button
                      className="close-btn"
                      onClick={() => setShowForm(false)}
                    >
                      <X />
                    </button>
                  </div>

                  <form onSubmit={saveStudent}>
                    <h3 className="form-subtitle">Personal Information</h3>

                    <div className="form-grid">
                      <Field label="Full Name" name="fullName" value={form.fullName} onChange={updateField} required />
                      <Field label="College Email" name="email" type="email" value={form.email} onChange={updateField} required />
                      <Field label="Student ID" name="studentId" value={form.studentId} onChange={updateField} required />
                      <Field label="University Roll Number" name="rollNumber" value={form.rollNumber} onChange={updateField} required />
                      <Field label="Phone Number" name="phone" value={form.phone} onChange={updateField} required />
                      <Field label="Date of Birth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={updateField} />
                      <SelectField label="Gender" name="gender" value={form.gender} onChange={updateField} options={["Male", "Female", "Other"]} />
                      <Field label="Address" name="address" value={form.address} onChange={updateField} />
                    </div>

                    <h3 className="form-subtitle">Academic Information</h3>

                    <div className="form-grid">
                      <SelectField label="Department" name="department" value={form.department} onChange={updateField} options={["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Electrical"]} />
                      <Field label="Degree / Course" name="course" value={form.course} onChange={updateField} required />
                      <SelectField label="Current Semester" name="semester" value={String(form.semester)} onChange={updateField} options={["1", "2", "3", "4", "5", "6", "7", "8"]} />
                      <Field label="Section" name="section" value={form.section} onChange={updateField} />
                      <Field label="Batch" name="batch" value={form.batch} onChange={updateField} />
                      <Field label="Current CGPA" name="cgpa" type="number" value={form.cgpa} onChange={updateField} />
                      <Field label="Active Backlogs" name="backlogs" type="number" value={form.backlogs} onChange={updateField} />
                    </div>

                    <h3 className="form-subtitle">Attendance Information</h3>

                    <div className="form-grid">
                      <Field label="Total Classes" name="totalClasses" type="number" value={form.totalClasses} onChange={updateField} />
                      <Field label="Classes Attended" name="attendedClasses" type="number" value={form.attendedClasses} onChange={updateField} />
                    </div>

                    <h3 className="form-subtitle">Skills & Placement Information</h3>

                    <div className="form-grid">
                      <Field label="Technical Skills (comma separated)" name="skills" value={form.skills} onChange={updateField} placeholder="C++, JavaScript, React, MongoDB" />
                      <Field label="Certifications (comma separated)" name="certifications" value={form.certifications} onChange={updateField} placeholder="AWS, NPTEL, Python" />
                      <SelectField label="Placement Status" name="placementStatus" value={form.placementStatus} onChange={updateField} options={["Not Eligible", "Preparing", "Eligible", "Placed"]} />
                      <Field label="Internship Experience" name="internshipExperience" value={form.internshipExperience} onChange={updateField} placeholder="Internship details" />
                      <Field label="Company Name" name="companyName" value={form.companyName} onChange={updateField} />
                      <Field label="Package (LPA)" name="package" type="number" value={form.package} onChange={updateField} />
                    </div>

                    <div className="form-actions">
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => setShowForm(false)}
                      >
                        Cancel
                      </button>

                      <button className="primary-btn" type="submit">
                        {editingId ? "Save Changes" : "Register Student"}
                      </button>
                    </div>
                  </form>
                </section>
              )}

              <StudentDirectory
                students={filteredStudents}
                search={search}
                setSearch={setSearch}
                department={department}
                setDepartment={setDepartment}
                semester={semester}
                setSemester={setSemester}
                departments={departments}
                onEdit={openEditForm}
                onDelete={deleteStudent}
                attendancePercent={attendancePercent}
                downloadCSV={downloadCSV}
              />
            </>
          )}

          {activePage === "Academics" && (
            <DataPage
              title="Academic Performance"
              subtitle="Monitor CGPA and academic progress"
              icon={BookOpen}
              students={students}
              type="academics"
            />
          )}

          {activePage === "Attendance" && (
            <DataPage
              title="Attendance Monitoring"
              subtitle="Track student attendance and identify shortages"
              icon={CalendarCheck}
              students={students}
              type="attendance"
              attendancePercent={attendancePercent}
            />
          )}

          {activePage === "Placements" && (
            <DataPage
              title="Placement & Career Readiness"
              subtitle="Monitor student placement preparation and outcomes"
              icon={BriefcaseBusiness}
              students={students}
              type="placements"
            />
          )}

          {loading && <p className="empty-state">Loading student records...</p>}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, note }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={21} />
      </div>
      <p>{label}</p>
      <h2>{value}</h2>
      <span>{note}</span>
    </div>
  );
}

function Field({
  label, name, value, onChange,
  type = "text", required = false, placeholder
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        min={type === "number" ? 0 : undefined}
        max={name === "cgpa" ? 10 : undefined}
      />
    </label>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select name={name} value={value ?? ""} onChange={onChange}>
        <option value="">Select {label}</option>
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function StudentTable({
  students, onEdit, onDelete,
  attendancePercent, compact = false
}) {
  if (!students.length) {
    return <p className="empty-state">No student records found.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="erp-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll Number</th>
            <th>Department</th>
            <th>Semester</th>
            <th>CGPA</th>
            {!compact && <th>Attendance</th>}
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>
                <strong>{student.fullName}</strong>
                <small>{student.email}</small>
              </td>
              <td>{student.rollNumber || "—"}</td>
              <td>{student.department || "—"}</td>
              <td>{student.semester || "—"}</td>
              <td>
                <span className="cgpa-pill">
                  {student.cgpa ?? 0}
                </span>
              </td>
              {!compact && <td>{attendancePercent(student)}%</td>}
              <td>
                <button
                  className="icon-action edit"
                  title="Edit"
                  onClick={() => onEdit(student)}
                >
                  <Pencil size={15} />
                </button>
                <button
                  className="icon-action delete"
                  title="Delete"
                  onClick={() => onDelete(student._id)}
                >
                  <Trash2 size={15} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StudentDirectory({
  students, search, setSearch,
  department, setDepartment,
  semester, setSemester,
  departments, onEdit, onDelete,
  attendancePercent, downloadCSV
}) {
  return (
    <section className="panel directory-panel">
      <div className="directory-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search name, roll number or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
        >
          <option value="All">All Departments</option>
          {departments.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <select
          value={semester}
          onChange={e => setSemester(e.target.value)}
        >
          <option value="All">All Semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
            <option key={n} value={n}>Semester {n}</option>
          ))}
        </select>

        <button className="secondary-btn" onClick={downloadCSV}>
          Export CSV
        </button>
      </div>

      <StudentTable
        students={students}
        onEdit={onEdit}
        onDelete={onDelete}
        attendancePercent={attendancePercent}
      />
    </section>
  );
}

function DataPage({
  title, subtitle, icon: Icon,
  students, type, attendancePercent
}) {
  let content = [];

  if (type === "academics") {
    content = students.map(s => ({
      name: s.fullName,
      roll: s.rollNumber || "—",
      detail: `Semester ${s.semester || "—"} · ${s.course || "—"}`,
      value: `${s.cgpa ?? 0} CGPA`,
      status: (s.backlogs || 0)
        ? `${s.backlogs} Backlogs`
        : "No Backlogs"
    }));
  }

  if (type === "attendance") {
    content = students.map(s => ({
      name: s.fullName,
      roll: s.rollNumber || "—",
      detail: `${s.attendedClasses || 0} / ${s.totalClasses || 0} classes`,
      value: `${attendancePercent(s)}%`,
      status: attendancePercent(s) < 75
        ? "Attendance Shortage"
        : "Satisfactory"
    }));
  }

  if (type === "placements") {
    content = students.map(s => ({
      name: s.fullName,
      roll: s.rollNumber || "—",
      detail: (s.skills || []).join(", ") || "No skills added",
      value: s.placementStatus || "Preparing",
      status: s.companyName || `${(s.skills || []).length} skills`
    }));
  }

  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">STUDENT INSIGHTS</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <div className="large-page-icon">
          <Icon size={28} />
        </div>
      </div>

      <section className="panel data-panel">
        <div className="panel-heading">
          <div>
            <h2>Student Records</h2>
            <p>{students.length} students</p>
          </div>
        </div>

        {!content.length ? (
          <p className="empty-state">
            No student data available. Add student records to get started.
          </p>
        ) : (
          <div className="insight-list">
            {content.map((item, i) => (
              <div className="insight-row" key={i}>
                <div className="insight-avatar">
                  {item.name?.charAt(0)?.toUpperCase()}
                </div>

                <div className="insight-person">
                  <strong>{item.name}</strong>
                  <span>{item.roll} · {item.detail}</span>
                </div>

                <strong className="insight-value">{item.value}</strong>

                <span className={`status-pill ${
                  item.status === "Attendance Shortage" ? "warning" : ""
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default App;
