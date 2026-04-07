const request = require("supertest");
const { expect } = require("chai");

const app = require("../server");

describe("Notes API Test Suite", () => {

    it("should fetch all notes", async () => {
        const response = await request(app).get("/notes");
        expect(response.status).to.equal(200);
        expect(response.body).to.be.an("array");
    });

    it("should fetch a note by valid id", async () => {
        const resAll = await request(app).get("/notes");
        if (resAll.body.length === 0) return;

        const id = resAll.body[0].id;

        const response = await request(app).get(`/notes/${id}`);
        expect(response.status).to.equal(200);
        expect(response.body).to.have.property("id", id);
    });

    it("should return 404 for invalid note id", async () => {
        const response = await request(app).get("/notes/99999");
        expect(response.status).to.equal(404);
        expect(response.body).to.have.property("message");
    });

    it("should create a new note", async () => {
        const response = await request(app).post("/notes").send({
            title: "Test Note"
        });

        expect(response.status).to.equal(201);
        expect(response.body).to.have.property("title", "Test Note");
        expect(response.body).to.have.property("id");
    });

    it("should delete a note by id", async () => {
        const createRes = await request(app).post("/notes").send({
            title: "Delete Me"
        });

        const id = createRes.body.id;

        const response = await request(app).delete(`/notes/${id}`);
        expect(response.status).to.equal(200);
        expect(response.body).to.have.property("message");
    });

    it("should return 404 when deleting invalid note", async () => {
        const response = await request(app).delete("/notes/99999");
        expect(response.status).to.equal(404);
        expect(response.body).to.have.property("message");
    });

    it("should return notes with correct structure", async () => {
        const response = await request(app).get("/notes");

        expect(response.status).to.equal(200);

        if (response.body.length > 0) {
            expect(response.body[0]).to.have.property("id");
            expect(response.body[0]).to.have.property("title");
        }
    });

    it("should not create note when title is empty", async () => {
        const response = await request(app).post("/notes").send({
            title: ""
        });

        expect(response.status).to.equal(400);
    });

    it("should respond within acceptable time for GET /notes", async () => {
        const start = Date.now();

        const response = await request(app).get("/notes");

        const duration = Date.now() - start;

        expect(response.status).to.equal(200);
        expect(duration).to.be.lessThan(500);
    });

    it("should return 404 for invalid route", async () => {
        const response = await request(app).get("/wrong-route");
        expect(response.status).to.equal(404);
    });

    it("should create note with id property", async () => {
        const response = await request(app).post("/notes").send({
            title: "New Human Note"
        });

        expect(response.status).to.equal(201);
        expect(response.body).to.have.property("id");
    });

    it("should not delete same note twice", async () => {
        const createRes = await request(app).post("/notes").send({
            title: "Temp Delete"
        });

        const id = createRes.body.id;

        await request(app).delete(`/notes/${id}`);

        const response = await request(app).delete(`/notes/${id}`);

        expect(response.status).to.equal(404);
    });

    it("should always return array for GET /notes", async () => {
        const response = await request(app).get("/notes");
        expect(Array.isArray(response.body)).to.be.true;
    });

    it("should not return null response for GET /notes", async () => {
        const response = await request(app).get("/notes");
        expect(response.body).to.not.be.null;
    });

    it("should update note", async () => {
        const createRes = await request(app).post("/notes").send({
            title: "Old Title"
        });

        const id = createRes.body.id;

        const response = await request(app).put("/notes").send({
            id: id,
            title: "updated task",
            content: "updated content",
            status: "updated"
        });

        expect(response.status).to.equal(200);
        expect(response.body).to.have.property("data");
    });

});