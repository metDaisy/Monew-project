const baseApi = 'http://host.docker.internal:8080/api';

const ApiConfig = {
  url: {
    postUser: `${baseApi}/users`,
    login: `${baseApi}/users/login`,
    getComment: `${baseApi}/comments?articleId={articleId}&orderBy=createdAt&direction=DESC&cursor={cursor}&after={after}&limit={limit}`,
    postComment: `${baseApi}/comments`,
    postCommentLike: `${baseApi}/comments/{commentId}/comment-likes`,
    getInterest: `${baseApi}/interests?orderBy=name&direction=ASC&cursor={cursor}&after={after}&limit={limit}`,
    postInterest: `${baseApi}/interests`,
    postSubscription: `${baseApi}/interests/{interestId}/subscriptions`,
    getNotification: `${baseApi}/notifications?cursor={cursor}&after={after}&limit={limit}`,
    getArticles: `${baseApi}/articles?orderBy=publishDate&direction=DESC&cursor={cursor}&after={after}&limit={limit}`,
    getArticle: `${baseApi}/articles/{articleId}`,
    getSource: `${baseApi}/articles/sources`,
    postArticleView: `${baseApi}/articles/{articleId}/article-views`,
  },
  tag: {
    postUser: 'POST_users',
    login: 'POST_users_login',
    getComment: 'GET_comments',
    postComment: 'POST_comments',
    postCommentLike: 'POST_comment_likes',
    getInterest: 'GET_interests',
    postInterest: 'POST_interests',
    postSubscription: 'POST_subscriptions',
    getNotification: 'GET_notifications',
    getArticles: 'GET_articles',
    getArticle: 'GET_article_detail',
    getSource: 'GET_article_sources',
    postArticleView: 'POST_article_views',
  },
};

export default ApiConfig;
