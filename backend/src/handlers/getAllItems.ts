import { APIGatewayProxyResult } from "aws-lambda";
import AWS from "aws-sdk";
import { Item, APIGatewayProxyEvent } from "../types";

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const getAllItems = async (
  event: APIGatewayProxyEvent,
): Promise<APIGatewayProxyResult> => {
  const tableName = process.env.DYNAMODB_TABLE || "";

  try {
    const result = await dynamoDB
      .scan({
        TableName: tableName,
      })
      .promise();

    const items: Item[] = ((result.Items as Item[]) || []).sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(items),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        message: "Could not retrieve items",
        error: (error as Error).message,
      }),
    };
  }
};

export const main = getAllItems;
