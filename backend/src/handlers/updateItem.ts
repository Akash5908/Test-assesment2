import { APIGatewayProxyResult } from "aws-lambda";
import AWS from "aws-sdk";
import { Item, UpdateItemRequest, APIGatewayProxyEvent } from "../types";

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const updateItem = async (
  event: APIGatewayProxyEvent,
): Promise<APIGatewayProxyResult> => {
  const tableName = process.env.DYNAMODB_TABLE || "";
  const itemId = event.pathParameters?.id;

  if (!itemId) {
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ message: "Item ID is required" }),
    };
  }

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

  const { name, description, category }: UpdateItemRequest = JSON.parse(
    event.body,
  );

  try {
    const existingItem = await dynamoDB
      .get({
        TableName: tableName,
        Key: { id: itemId },
      })
      .promise();

    if (!existingItem.Item) {
      return {
        statusCode: 404,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ message: "Item not found" }),
      };
    }

    const existing = existingItem.Item as Item;
    const updateExpression =
      "SET #n = :name, description = :description, category = :category, updatedAt = :updatedAt";
    const expressionAttributeValues = {
      ":name": name || existing.name,
      ":description":
        description !== undefined ? description : existing.description,
      ":category": category || existing.category,
      ":updatedAt": new Date().toISOString(),
    };
    const expressionAttributeNames = {
      "#n": "name",
    };

    const result = await dynamoDB
      .update({
        TableName: tableName,
        Key: { id: itemId },
        UpdateExpression: updateExpression,
        ExpressionAttributeValues: expressionAttributeValues,
        ExpressionAttributeNames: expressionAttributeNames,
        ReturnValues: "ALL_NEW",
      })
      .promise();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(result.Attributes),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        message: "Could not update item",
        error: (error as Error).message,
      }),
    };
  }
};

export const main = updateItem;
