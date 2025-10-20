export default {
	'/test/': function(){
    return 'hello world'
  },
  '/page1/': function(){
    return '<b>page1 hello!!</b>';
  },
  '/handler/': function(data,resp){
    resp.setHeader('Content-Type', 'application/json');
    console.log(data.post)
    console.log(data.get)
		return 'form data received';
  }
}

