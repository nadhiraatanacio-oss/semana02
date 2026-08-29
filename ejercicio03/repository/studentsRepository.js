let students = [
  { id: 1, name: "Ana", email: "ana@correo.com", career: "Sistemas", phone: "987654321", grade: 18, status: "activo" },
  { id: 2, name: "Luis", email: "luis@correo.com", career: "Redes", phone: "912345678", grade: 14, status: "inactivo" },
  { id: 3, name: "Pedro", email: "pedro@correo.com", career: "Software", phone: "998877665", grade: 16, status: "activo" }
];

function getAll() {
  return students;
}

function getById(id) {
  return students.find(s => s.id === id);
}

function create(student) {
  student.id = students.length + 1;
  students.push(student);
  return student;
}

function update(id, updateData) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updateData };
    return students[index];
  }
  return null;
}

function remove(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    return students.splice(index, 1)[0];
  }
  return null;
}

function listByStatus(status) {
  return students.filter(s => s.status === status);
}

function listByGrade(grade) {
  return students.filter(s => s.grade >= grade);
}

module.exports = { getAll, getById, create, update, remove, listByStatus, listByGrade };