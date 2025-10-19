import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class PhotoModel {
  @Field(() => Int) id: number;
  @Field() url: string;
  @Field() filename: string;
  @Field({ nullable: true }) mimeType?: string;
  @Field(() => Int, { nullable: true }) size?: number;
}

@ObjectType()
export class UserModel {
  @Field(() => Int) id: number;
  @Field() keycloakSub: string;
  @Field({ nullable: true }) email?: string;
  @Field({ nullable: true }) fullName?: string;
  @Field({ nullable: true }) phone?: string;
  @Field({ nullable: true }) bio?: string;
  @Field({ nullable: true }) avatarUrl?: string;
  @Field(() => [PhotoModel], { nullable: true }) photos?: PhotoModel[];
}
