import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateTaskDto } from "./dto/create-task.dto";
import { QueryTasksDto } from "./dto/query-tasks.dto";

const DEFAULT_TAKE = 20;

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  // TODO (TP-5, TP-6): endpoint ini masih over-fetching (semua kolom, semua baris).
  // Lengkapi select, skip/take, dan filter done sesuai jawaban TP Anda.
  async findAll(query: QueryTasksDto) {
    const { skip = 0, take = DEFAULT_TAKE, done } = query;
    return this.prisma.task.findMany({
      where: done !== undefined ? { done } : {},
      orderBy: { createdAt: "desc" },
      skip,
      take,
    });
  }

  async findOne(id: string) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task ${id} tidak ditemukan`);
    }
    return task;
  }

  async create(dto: CreateTaskDto) {
    return this.prisma.task.create({ data: { title: dto.title } });
  }

  async toggleDone(id: string, done: boolean) {
    await this.findOne(id);
    return this.prisma.task.update({ where: { id }, data: { done } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.task.delete({ where: { id } });
  }

  // TODO (TP-8): tambahkan CacheInterceptor + CacheTTL di controller untuk endpoint ini.
  async getStats() {
    const [total, done] = await Promise.all([
      this.prisma.task.count(),
      this.prisma.task.count({ where: { done: true } }),
    ]);
    return { total, done, pending: total - done };
  }
}
