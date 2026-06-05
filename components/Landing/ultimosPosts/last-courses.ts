"use server";

export interface CourseImage {
  url: string;
  id: number;
  originalname: string;
  filename: string;
  curso_id: number;
  createdAt: string;
  updatedAt: string;
}

export interface CourseInscription {
  id_aluno: number;
}

export interface Course {
  valorDescontado: number;
  id: number;
  nome: string;
  objectivo: string;
  categoria: string;
  descricao: string;
  desconto: string;
  valor: number;
  duracao: string;
  tipocurso: string;
  horario: string;
  promocao: string | null;
  iva: number;
  inscricao: {
    valorDescontado: number;
    id: string;
    valor: number;
    desconto: number;
    idCurso: number;
    createdAt: string;
    updatedAt: string;
  } | null;
  Imagens: CourseImage[];
  CursoRegistados: CourseInscription[];
}

export async function getLatestCourses(limit: number = 4): Promise<Course[]> {
  try {
    const response = await fetch("https://backend.unitec.academy/vercursos", {
      next: {
        revalidate: 3600, // Revalida a cada 1 hora
      },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar cursos: ${response.status}`);
    }

    const courses: Course[] = await response.json();

    // Filtrar cursos com imagem válida e ordenar por ID (mais recentes primeiro)
    const coursesWithImages = courses.filter(
      (course) => course.Imagens && course.Imagens.length > 0
    );

    // Ordenar por ID decrescente (mais recentes primeiro)
    const sortedCourses = [...coursesWithImages].sort((a, b) => b.id - a.id);

    // Retornar os primeiros 'limit' cursos
    return sortedCourses.slice(0, limit);
  } catch (error) {
    console.error("Erro ao buscar cursos:", error);
    return [];
  }
}

export async function getCourseById(id: number): Promise<Course | null> {
  try {
    const response = await fetch("https://backend.unitec.academy/vercursos", {
      next: {
        revalidate: 3600,
      },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar curso: ${response.status}`);
    }

    const courses: Course[] = await response.json();
    const course = courses.find((c) => c.id === id);

    return course || null;
  } catch (error) {
    console.error("Erro ao buscar curso por ID:", error);
    return null;
  }
}