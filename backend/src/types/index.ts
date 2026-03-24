export interface Item {
  id: string;
  name: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateItemRequest {
  name: string;
  description?: string;
  category?: string;
}

export interface UpdateItemRequest {
  name?: string;
  description?: string;
  category?: string;
}

export interface APIGatewayProxyEvent {
  body?: string;
  pathParameters?: {
    id?: string;
  };
  headers?: {
    [key: string]: string;
  };
}

export interface APIGatewayProxyResponse {
  statusCode: number;
  headers: {
    'Content-Type': string;
    'Access-Control-Allow-Origin': string;
    [key: string]: string;
  };
  body: string;
}
