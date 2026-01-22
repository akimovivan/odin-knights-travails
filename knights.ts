const maxBoardSize = 8;
const allowedMoves: Array<Move> = [
  { x: 2, y: -1 },
  { x: 2, y: 1 },
  { x: -2, y: 1 },
  { x: -2, y: -1 },
  { x: 1, y: 2 },
  { x: 1, y: -2 },
  { x: -1, y: 2 },
  { x: -1, y: -2 },
];

interface Move {
  x: number;
  y: number;
}

type Position = Move;

class Queue<T> {
  private items: Array<T> = [];

  enqueue(item: T): void {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

class BoardNode implements Position {
  x: number;
  y: number;
  distance: number;
  prev: BoardNode | null;
  constructor(p: Position, distance = 0, prev: BoardNode | null = null) {
    this.x = p.x;
    this.y = p.y;
    this.distance = distance;
    this.prev = prev;
  }

  reconstructPath(): Array<Position> {
    const path = [];
    let node: BoardNode | null = this;
    while (node !== null) {
      path.unshift({ x: node.x, y: node.y });
      node = node.prev;
    }
    return path;
  }
}

function main(): void {
  knightMoves({ x: 3, y: 3 }, { x: 4, y: 3 });
}

function isValid(p: Position): boolean {
  return !(p.x < 0 || p.y < 0 || p.x >= maxBoardSize || p.y >= maxBoardSize);
}

function knightMoves(start: Position, goal: Position): void {
  const visited = new Set<BoardNode>();
  const q = new Queue<BoardNode>();
  q.enqueue(new BoardNode(start));

  let node: BoardNode | undefined;
  while (!q.isEmpty()) {
    node = q.dequeue();
    if (node === undefined) {
      throw Error("Queue is empty");
    }

    if (node.x === goal.x && node.y === goal.y) {
      break;
    }

    if (!visited.has(node)) {
      visited.add(node);
      for (const move of allowedMoves) {
        const newPosition = { x: move.x + node.x, y: move.y + node.y };
        if (isValid(newPosition)) {
          q.enqueue(new BoardNode(newPosition, node.distance + 1, node));
        }
      }
    }
  }
  if (node === undefined) {
    throw new Error("Node is undefined");
  }
  const answer = node.reconstructPath();
  console.log(`You arrived in ${node?.distance} Moves`);
  console.log(answer);
}

main();
