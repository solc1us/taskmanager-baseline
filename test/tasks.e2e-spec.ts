import { afterAll, beforeAll, describe, expect, it} from "@jest/globals";
import { Test } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import request from "supertest";
import { randomUUID } from "crypto";
import { AppModule } from "../src/app.module";

describe("Tasks (e2e)", () => {
  let app: INestApplication;

  // TODO setup (Bagian C): ketik beforeAll dan afterAll dari TP-4 di sini,
  // dengan isian (a) dan (b) sesuai jawaban TP Anda.
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule],})
    .compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true, }),
    );
    await app.init();
  });
  afterAll(async () => {
    await app.close();
  });

  // TODO tes 401 (Bagian C): ganti baris it.todo di bawah ini dengan tes 401 dari Jurnal.
  it("GET /tasks tanpa token menghasilkan 401", async () => {
    await request(app.getHttpServer()).get("/tasks").expect(401);
  });

  // TODO alur lengkap (Bagian C): ganti baris it.todo di bawah ini dengan tes alur lengkap dari Jurnal.
  it("register lalu GET /tasks mengembalikan array", async () => {
    // Implement test case for registering and retrieving tasks
    const randomEmail = `user-${randomUUID()}@example.com`;
    const registerResponse = await request(app.getHttpServer())
      .post("/auth/register")
      .send({ email: randomEmail, password: "password" })
      .expect(201);

    const token = registerResponse.body.accessToken;
    
    const tasksResponse = await request(app.getHttpServer())
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`)
      
      expect(tasksResponse.status).toBe(200);
      expect(tasksResponse.body).toBeInstanceOf(Array);
    });
});


// curl -s -X POST http://localhost:3001/auth/register -H "Content-Type: application/json" -d '{"email":"uji@example.com","password":"password123"}"'

// curl -s -o /dev/null -w "%{size_download} byte, %{time_total} detik\n" -H "Authorization: Bearer $TOKEN" "http://localhost:3001/tasks"

// curl -s -o /dev/null -w "%{size_download} byte, %{time_total} detik\n" -H "Authorization: Bearer $TOKEN" "http://localhost:3001/tasks?take=5&skip=0"
// curl -s -o /dev/null -w "%{http_code}\n" -H "Authorization: Bearer $TOKEN" "http://localhost:3001/tasks?take=500"