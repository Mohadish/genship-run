try { sessionStorage.setItem('genship-run.back', '1'); sessionStorage.setItem('genship-run.q', location.search); } catch (e) { /* no storage */ }
location.replace('./');
