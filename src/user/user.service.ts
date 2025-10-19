// // src/users/users.service.ts
// import { Injectable, NotFoundException } from '@nestjs/common';
// import { PrismaService } from '../prisma/prisma.service';
// import { createWriteStream, promises as fsPromises } from 'fs';
// import { v4 as uuidv4 } from 'uuid';
// import mkdirp from 'mkdirp';
// import { FileUpload } from 'graphql-upload';
// import { join } from 'path';

// @Injectable()
// export class UsersService {
//   constructor(private prisma: PrismaService) {}

//   async findBySub(sub: string) {
//     const user = await this.prisma.user.findFirst({
//       where: { keycloakSub: sub, deleted: false },
//     });
//     if (!user) throw new NotFoundException('User not found');
//     return user;
//   }

//   // Local upload implementation
//   async uploadPhotoLocal(sub: string, file: FileUpload) {
//     const user = await this.findBySub(sub);

//     const { createReadStream, filename, mimetype } = file;
//     const stream = createReadStream();

//     const uploadDir = join(process.cwd(), 'uploads', 'users', String(user.id));
//     await mkdirp(uploadDir);

//     const unique = `${Date.now()}-${uuidv4()}-${filename}`;
//     const filepath = join(uploadDir, unique);

//     // Write stream to local file
//     await new Promise<void>((resolve, reject) => {
//       const writeStream = createWriteStream(filepath);
//       stream.pipe(writeStream);
//       writeStream.on('finish', () => resolve());
//       writeStream.on('error', (err) => reject(err));
//       stream.on('error', (err) => reject(err));
//     });

//     // get file size
//     const stat = await fsPromises.stat(filepath);
//     const size = stat.size;

//     // URL to return (serve /uploads as static at /static/)
//     const url = `/static/users/${user.id}/${unique}`;

//     const saved = await this.prisma.photo.create({
//       data: {
//         userId: user.id,
//         url,
//         filename,
//         mimeType: mimetype,
//         size,
//       },
//     });

//     return saved;
//   }

//   // Optional helper to set avatarUrl on user
//   async setAvatar(userId: number, photoId: number, url: string) {
//     return this.prisma.user.update({
//       where: { id: userId },
//       data: { avatarUrl: url },
//     });
//   }
// }
