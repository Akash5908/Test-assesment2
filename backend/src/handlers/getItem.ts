import { APIGatewayProxyResult } from "aws-lambda";
import AWS from "aws-sdk";
import { Item, APIGatewayProxyEvent } from "../types";

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const getItem = async (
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
    const result = await dynamoDB
      .get({
        TableName: tableName,
        Key: { id: itemId },
      })
      .promise();

    if (!result.Item) {
      return {
        statusCode: 404,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ message: "Item not found" }),
      };
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(result.Item as Item),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        message: "Could not retrieve item",
        error: (error as Error).message,
      }),
    };
  }
};

export const main = getItem;
