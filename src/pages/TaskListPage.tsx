import TaskListView from "../components/taskPage/TaskListView.tsx";
import type { TaskPageType } from "../utils/types/taskListTypes";

interface TaskListPageProps {
  page: TaskPageType;
}

/** One component powers All Tasks, Today, Upcoming, Overdue and Completed. */
export default function TaskListPage({ page }: TaskListPageProps) {
  // `key` gives each page fresh search / filter / pagination state when `page` changes.
  return <TaskListView key={page} page={page} />;
}

