const GRAPHQL_URL =
  import.meta.env?.VITE_GRAPHQL_URL ||
  (import.meta.env?.DEV ? '/graphql' : 'http://localhost:5000/graphql');
const TOKEN_KEY = 'learnspace_auth_token_v1';

export async function graphqlRequest(query, variables = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed with status ${response.status}.`);
  }

  const payload = await response.json();
  if (payload.errors?.length) {
    throw new Error(payload.errors.map((error) => error.message).join('\n'));
  }
  if (!payload.data) {
    throw new Error('The server returned no GraphQL data.');
  }

  return payload.data;
}

export function saveAuthToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export const CURRENT_USER_QUERY = `
  query CurrentUser {
    me {
      id name email role avatarColor bio title learningGoal joinedAt
    }
  }
`;

export const COURSE_FIELDS = `
  id title description thumbnail category difficulty tags teacherId teacherName
  teacherAvatarColor enrolmentCount rating createdAt updatedAt
  lessons { id title description content videoUrl duration order }
`;

export const ENROLLMENT_FIELDS = `
  id studentId studentName studentEmail courseId enrolledAt completedLessonIds
  completedCount totalLessons progress
`;
