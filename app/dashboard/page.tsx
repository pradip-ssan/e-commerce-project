import { syncUser } from "../actions/sync-user";

export default async function Dashboard() {
  await syncUser();

  return <h1>Dashboard</h1>;
}
