import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: 'a8a0e9427d2b4fc5b771f52a6aab1183'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'bf6067074e9748409c5999425d295246'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '5e49208027ea4f37b8be6a732da7413b'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '02ac910725fd4a70b504b273ae8632ca'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '03de381a5110457398ec15dcc16a22f1'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'ff9fdffe6ad44806bd8fcca07ee51ee9'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '390b338871c6412cac1b2845d6aefa5d'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '01403a52c409430d8a2a4201a9cd2ffd'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'ee881d00080f473aa0644fc6c4910d05'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '3ef4d5ad8554455998daa3ce2e0613dd'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '977ebf5b85484da9ba39634f25644793'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '558633f648e042be84278079a79de456'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '69315c3cda284658944e931678974e6e'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '01a418e8419f4695a9ea077023969188'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1c59dea7a5ce4de79790b3d0e084ba2f'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '22941c6496bf48f783023279e75d160c'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '42db1fd359264d1d9cb18edc340d0786'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4729212a3fca4f16a59c597856429691'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '49528e308af749c99a9b7e72d5ac338b'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '599f1cfea12a41148d37152981d3f30e'
                        key: {
                            endpoint: 'x_snc_wf_replay_live.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '626c88e94c7549429933732a4e5c9f4e'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6291198c4b124ecd943ab555e8b03cdd'
                        key: {
                            name: 'x_snc_wf_replay_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '65e79c09b69444ada8bc98fd41ac79d2'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '78c1768479714bc9b1338cfdc69fc227'
                        key: {
                            application_file: 'cd5c977c621e4c7ab630c9f4189eaac7'
                            source_artifact: 'a4d48feeab76425c85e1c98343c75eab'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c5ffca31a5b4999b4f942cbcad7bae6'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8aa39ca1b9304a8dbf6cf1ae8dd97470'
                        key: {
                            sys_security_acl: '558633f648e042be84278079a79de456'
                            sys_user_role: {
                                id: 'db81a46184af45f5a648caf5ba163161'
                                key: {
                                    name: 'x_snc_wf_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '924ba00b61744d10a4873e62c4c25caa'
                        key: {
                            sys_security_acl: '3ef4d5ad8554455998daa3ce2e0613dd'
                            sys_user_role: {
                                id: 'db81a46184af45f5a648caf5ba163161'
                                key: {
                                    name: 'x_snc_wf_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '969af62e0525414fb5c78e38f8822c81'
                        key: {
                            name: 'x_snc_wf_replay_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'a4d48feeab76425c85e1c98343c75eab'
                        key: {
                            name: 'x_snc_wf_replay_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c2770d5826cc415694e7333a871cd16c'
                        key: {
                            name: 'x_snc_wf_replay_case'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8d488c884964332a88a39162383024f'
                        key: {
                            sys_security_acl: 'ff9fdffe6ad44806bd8fcca07ee51ee9'
                            sys_user_role: {
                                id: 'db81a46184af45f5a648caf5ba163161'
                                key: {
                                    name: 'x_snc_wf_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'cd5c977c621e4c7ab630c9f4189eaac7'
                        key: {
                            name: 'x_snc_wf_replay/bundle'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'db81a46184af45f5a648caf5ba163161'
                        key: {
                            name: 'x_snc_wf_replay.operator'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'dc7f20923c29413d8dca8d6ce56484c8'
                        key: {
                            application_file: 'f6ce2fadd3084bccad24645948508ad4'
                            source_artifact: 'a4d48feeab76425c85e1c98343c75eab'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'f6ce2fadd3084bccad24645948508ad4'
                        key: {
                            name: 'x_snc_wf_replay/bundle.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fdfc5a1b35744211bf6c67ab3656787c'
                        key: {
                            application_file: '599f1cfea12a41148d37152981d3f30e'
                            source_artifact: 'a4d48feeab76425c85e1c98343c75eab'
                        }
                    },
                ]
            }
        }
    }
}
