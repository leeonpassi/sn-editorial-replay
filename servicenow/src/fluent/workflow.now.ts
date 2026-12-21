import page from '../client/index.html'
import { UiPage, Acl, ApplicationMenu, BusinessRule, Record, RestMessage, Role, StringColumn, Table } from '@servicenow/sdk/core'

export const requester = Role({
    name: 'x_snc_lp_replay.requester',
    description: 'Submit Editorial Replay requests and read own results',
})

export const x_snc_lp_replay_request = Table({
    name: 'x_snc_lp_replay_request',
    label: 'Editorial Replay Request',
    accessibleFrom: 'package_private',
    allowWebServiceAccess: false,
    createAccessControls: false,
    schema: {
        payload: StringColumn({ label: 'Input JSON', maxLength: 16000, mandatory: true }),
        stage: StringColumn({ label: 'Processing state', maxLength: 40, readOnly: true, default: 'queued' }),
        outcome: StringColumn({ label: 'Advisory result', maxLength: 8000, readOnly: true }),
        trace_id: StringColumn({ label: 'API trace ID', maxLength: 64, readOnly: true }),
    },
})

Acl({ $id: Now.ID['submit'], type: 'record', table: 'x_snc_lp_replay_request', operation: 'create', roles: [requester] })
Acl({ $id: Now.ID['own'], type: 'record', table: 'x_snc_lp_replay_request', operation: 'read', roles: [requester],
    script: 'answer = current.getValue("sys_created_by") == gs.getUserName();' })
Acl({ $id: Now.ID['no-edit'], type: 'record', table: 'x_snc_lp_replay_request', operation: 'write', script: 'answer = false;' })
Acl({ $id: Now.ID['no-delete'], type: 'record', table: 'x_snc_lp_replay_request', operation: 'delete', script: 'answer = false;' })

const menu = ApplicationMenu({ $id: Now.ID['menu'], title: 'Editorial Replay', roles: [requester], active: true })
Record({
    $id: Now.ID['list'], table: 'sys_app_module',
    data: { title: 'Requests', application: menu, link_type: 'LIST', name: 'x_snc_lp_replay_request',
            roles: ['x_snc_lp_replay.requester'], active: true, order: 100 },
})

RestMessage({
    $id: Now.ID['gateway'], name: 'Editorial Replay',
    endpoint: 'https://gateway.invalid/v1/runs',
    functions: [{ name: 'submit', httpMethod: 'POST', endpoint: 'https://gateway.invalid/v1/runs' }],
})

BusinessRule({
    $id: Now.ID['initialize'], name: 'Clear caller-supplied results', table: 'x_snc_lp_replay_request',
    action: ['insert'], when: 'before', active: true, order: 100,
    script: "current.setValue('stage', 'queued'); current.setValue('outcome', ''); current.setValue('trace_id', '');",
})

BusinessRule({
    $id: Now.ID['dispatch'], name: 'Dispatch Editorial Replay', table: 'x_snc_lp_replay_request',
    action: ['insert'], when: 'async', active: true, order: 200,
    script: Now.include('../server/dispatch.server.js'),
})

UiPage({
    $id: Now.ID['workbench'], endpoint: 'x_snc_lp_replay_workbench.do',
    direct: true, html: page
})
Record({
    $id: Now.ID['launch'], table: 'sys_app_module',
    data: { title: 'Workbench', application: menu, link_type: 'DIRECT',
            query: 'x_snc_lp_replay_workbench.do', roles: ['x_snc_lp_replay.requester'], active: true, order: 50 },
})

Acl({ $id: Now.ID['page-access'], type: 'ui_page', name: 'x_snc_lp_replay_workbench', operation: 'read', roles: [requester] })
