const baseApi = "http://host.docker.internal:8080/api";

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
    postArticleView: `${baseApi}/articles/{articleId}/article-views`
  },
  tag: {
    postUser: "POST /api/users",
    login: "POST /api/users/login",
    getComment: "GET /api/comments",
    postComment: "POST /api/comments",
    postCommentLike: "POST /api/comments/{commentId}/comment-likes",
    getInterest: "GET /api/interests",
    postInterest: "POST /api/interests",
    postSubscription: "POST /api/{interestId}/subscriptions",
    getNotification: "GET /api/notifications",
    getArticle: "GET /api/articles/{articleId}",
    getArticles: "GET /api/articles",
    getSource: "GET /api/articles/sources",
    postArticleView: "POST /api/articles/{articleId}/article-views"
  }
}

export default ApiConfig;
