export interface GetRequest {
  url: string;
  userId: string;
  tag: string;
}

export interface PostRequest extends GetRequest{
  body: string;
}
