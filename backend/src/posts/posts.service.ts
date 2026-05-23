import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { UsersService } from '../users/users.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
    private usersService: UsersService,
  ) {}

  async findAll(): Promise<Post[]> {
    return this.postsRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number): Promise<Post> {
    const post = await this.postsRepository.findOne({ where: { id } });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async create(dto: CreatePostDto, userId: number): Promise<Post> {
    const author = await this.usersService.findById(userId);
    if (!author) throw new NotFoundException('User not found');
    const post = this.postsRepository.create({ ...dto, author });
    return this.postsRepository.save(post);
  }

  async update(id: number, dto: UpdatePostDto, userId: number): Promise<Post> {
    const post = await this.findOne(id);
    if (post.author.id !== userId) throw new ForbiddenException('Not your post');
    Object.assign(post, dto);
    return this.postsRepository.save(post);
  }

  async remove(id: number, userId: number): Promise<void> {
    const post = await this.findOne(id);
    if (post.author.id !== userId) throw new ForbiddenException('Not your post');
    await this.postsRepository.remove(post);
  }
}
