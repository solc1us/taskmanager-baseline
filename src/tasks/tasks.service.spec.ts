import { beforeEach, describe, expect, it, jest, } from "@jest/globals";
import { Test } from "@nestjs/testing";
import { NotFoundException } from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { PrismaService } from "../prisma/prisma.service";

describe("TasksService", () => {
  let service: TasksService;

  const prismaMock = {
    task: { findUnique:  jest.fn<any>(), delete: jest.fn<any>() },
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  // TODO tes NotFound (Bagian B): lengkapi tes ini berdasarkan kerangka TP-2 dan jawaban TP Anda,
  // sehingga tes ini memverifikasi findOne melempar NotFoundException saat task tidak ditemukan.
  it("findOne melempar NotFoundException jika task tidak ditemukan", async () => {
    prismaMock.task.findUnique.mockResolvedValue(null);
    await expect(service.findOne("x")).rejects.toThrow(NotFoundException);
  });

  // TODO tes AAA (Bagian B): tambahkan di sini dua tes dengan pola Arrange, Act, Assert
  // (findOne mengembalikan task jika ditemukan, dan remove memanggil delete untuk id yang ada)
  // sesuai instruksi Jurnal Bagian B. 
  it("findOne mengembalikan task jika ditemukan", async () => {
    const mockTask = { id: "1", title: "Test Task", done: false };
    prismaMock.task.findUnique.mockResolvedValue(mockTask);
    const result = await service.findOne("1");
    expect(result).toEqual(mockTask);
  });

  it("remove memanggil delete untuk id yang ada", async () => {
    const mockTask = { id: "1", title: "Test Task", done: false };
    prismaMock.task.findUnique.mockResolvedValue(mockTask);
    prismaMock.task.delete.mockResolvedValue(mockTask);
    
    await service.remove("1");
    
    expect(prismaMock.task.delete).toHaveBeenCalledWith({ where: { id: "1" } });
  });
  
});
