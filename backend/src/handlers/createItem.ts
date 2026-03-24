import { APIGatewayProxyResult } from "aws-lambda";
import AWS from "aws-sdk";
import { Item, CreateItemRequest, APIGatewayProxyEvent } from "../types";

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const createItem = async (
  event: APIGatewayProxyEvent,
): Promise<APIGatewayProxyResult> => {
  const tableName = process.env.DYNAMODB_TABLE || "";

  if (!event.body) {
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ message: "Request body is required" }),
    };
  }

  const { name, description, category }: CreateItemRequest = JSON.parse(
    event.body,
  );

  if (!name) {
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ message: "Name is required" }),
    };
  }

  const id = require("crypto").randomUUID();
  const timestamp = new Date().toISOString();

  const item: Item = {
    id,
    name,
    description: description || "",
    category: category || "General",
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  try {
    await dynamoDB
      .put({
        TableName: tableName,
        Item: item,
      })
      .promise();

    return {
      statusCode: 201,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(item),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        message: "Could not create item",
        error: (error as Error).message,
      }),
    };
  }
};

export const main = createItem;
