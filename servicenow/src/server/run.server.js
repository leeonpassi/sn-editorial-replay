(function(request,response){
    try {
        response.setHeader('Cache-Control','no-store');
        var body = request.body.data;
        if (body.action === 'agent_sample') {
            if (!gs.hasRole('admin')) throw Error('denied');
            var run = new DecisionEngine().read(body.id);
            if (!run.own || run.result.source !== 'simulation') throw Error('denied');
            var row = new GlideRecord('x_snc_lp_replay_run');
            if (!row.get(body.id)) throw Error('missing');
            var input = JSON.parse(JSON.parse(row.getValue('snapshot')).request).input;
            if (JSON.stringify(input) !== JSON.stringify({"items":[{"id":"welcome","title":"Welcome","mandatory":false,"relevant":false},{"id":"flow","title":"Flow Designer deployment","mandatory":false,"relevant":true},{"id":"cmdb","title":"CMDB quality checks","mandatory":false,"relevant":true},{"id":"patch","title":"Mandatory upgrade advisory","mandatory":true,"relevant":true}],"order":["flow","cmdb","welcome","patch"]})) throw Error('invalid');
            var answer = new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({
                targetRecordId:body.id,targetTable:'x_snc_lp_replay_run',usecaseId:'e3a2e02cc164400fbae2fd78948f17fc',
                conversationUser:gs.getUserID(),objective:'Evaluate this synthetic JSON with your assigned tool and report the decision: '+JSON.stringify({"items":[{"id":"welcome","title":"Welcome","mandatory":false,"relevant":false},{"id":"flow","title":"Flow Designer deployment","mandatory":false,"relevant":true},{"id":"cmdb","title":"CMDB quality checks","mandatory":false,"relevant":true},{"id":"patch","title":"Mandatory upgrade advisory","mandatory":true,"relevant":true}],"order":["flow","cmdb","welcome","patch"]})
            });
            response.setBody({execution:answer});
            return;
        }
        response.setBody(new DecisionEngine().execute(body));
    } catch(err) {
        var reason = String(err.message);
        var codes = {denied:403,missing:404,blocked:409,conflict:409,stale:409,unmapped:503,ambiguous:409};
        response.setStatus(codes[reason] || 422);
        response.setBody({error:codes[reason] ? reason : 'invalid'});
    }
})(request,response);
