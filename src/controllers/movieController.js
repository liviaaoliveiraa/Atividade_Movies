import * as model from '../models/movieModel.js';

export const getAll = async (req, res) => {
    try {
        const filmes = await model.findAll(req.query);

        if (!filmes || filmes.length === 0) {
            return res.status(200).json({
                message: 'Nenhum filme encontrado.',
            });
        }
        res.json(filmes);
    } catch (error) {
        console.error('Erro ao buscar filmes:', error);
        res.status(500).json({ error: 'Erro ao buscar filmes' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }
        const { title, description, duration, genre, rating } = req.body;

         if (!title || title.length < 3) {
             return res.status(400).json({
                 error: 'O título é obrigatório e deve ter no mínimo 3 caracteres.',
             });
         }

        if (!description || description.length < 10) {
            return res.status(400).json({
                error: 'A descrição é obrigatória e deve ter no mínimo 10 caracteres.',
            });
        }
     const durationInt = parseInt(duration);
     if (isNaN(durationInt) || durationInt <= 0) {
         return res.status(400).json({
             error: 'A duração deve ser um número inteiro positivo.',
         });
     }

       if (durationInt > 300) {
           return res.status(400).json({
               error: 'Filmes com duração maior que 300 minutos não podem ser cadastrados.',
           });
       }

  const genresValidos = [
      'Ação',
      'Drama',
      'Comédia',
      'Terror',
      'Romance',
      'Animação',
      'Ficção Científica',
      'Suspense',
  ];

       if (!genre || !genresValidos.includes(genre)) {
           return res.status(400).json({
               error: 'Gênero inválido.',
           });
       }

        const ratingFloat = parseFloat(rating);
        if (isNaN(ratingFloat) || ratingFloat < 0 || ratingFloat > 10) {
            return res.status(400).json({
                error: 'A avaliação deve estar entre 0 e 10.',
            });
        }

        const exists = await model.findAll({ title });
        if (exists.length > 0) {
            return res.status(400).json({
                error: 'Já existe um filme cadastrado com esse título.',
            });
        }

        const data = await model.create({
            title,
            description,
            duration: parseInt (duration),
            genre,
            rating: parseFloat (rating),
            available: true,
        });

        res.status(201).json({
            message: 'Filme cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar Filme:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o filme.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Filme não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar Filme:', error);
        res.status(500).json({ error: 'Erro ao buscar Filme' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }

        if (isNaN(id))
            return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para atualizar.' });
        }

         if (!exists.available) {
      return res.status(400).json({ error: 'Filme indisponível, não pode ser atualizado.' });
  }

        const data = await model.update(id, req.body);
        res.json({
            message: `O Filme "${data.title}" foi atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar filme' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para deletar.' });
        }

         if (exists.rating >= 9) {
             return res.status(400).json({
                 error: 'Filmes com avaliação maior ou igual a 9 não podem ser deletados.',
             });
         }

        await model.remove(id);
        res.json({
            message: `O filme "${exists.title}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar registro' });
    }
};
