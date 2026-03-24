import { APIGatewayProxyResult } from "aws-lambda";
import AWS from "aws-sdk";
import { APIGatewayProxyEvent } from "../types";

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const deleteItem = async (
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

    await dynamoDB
      .delete({
        TableName: tableName,
        Key: { id: itemId },
      })
      .promise();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        message: "Item deleted successfully",
        id: itemId,
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        message: "Could not delete item",
        error: (error as Error).message,
      }),
    };
  }
};

export const main = deleteItem;
