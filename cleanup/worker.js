export default {async scheduled(event,env){await env.DB.prepare('DELETE FROM docs WHERE created < ?').bind(Date.now()-30*86400000).run();}};
