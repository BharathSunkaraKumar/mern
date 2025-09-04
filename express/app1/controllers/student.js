import express from "express";

const allStudents = (req, res) => {
    res.send("All students")
}

const createStudent = (req, res) => {
    res.send("create students")
}

const updateStudent = (req, res) => {
    res.send("update students")
}

const deleteStudent = (req, res) => {
    res.send("delete students")
}

export {allStudents, createStudent, updateStudent, deleteStudent}