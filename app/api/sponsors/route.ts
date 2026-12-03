import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("sponsor-site");

    const sponsors = await db
      .collection("sponsors")
      .find({ isVisible: true })
      .sort({ amount: -1, createdAt: -1 })
      .toArray();

    return NextResponse.json(sponsors);
  } catch (error) {
    console.error("후원자 조회 오류:", error);

    return NextResponse.json(
      { error: "후원자 목록을 불러오지 못했습니다." },
      { status: 500 }
    );
  }
}