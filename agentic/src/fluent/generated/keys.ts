import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '3d2ff4fa719d586daa394d202b44db8a': {
                        table: 'sn_aia_usecase'
                        id: '3d2ff4fa719d586daa394d202b44db8a'
                    }
                    '5ad1e0f8ec6853cd8470107e7778b83a': {
                        table: 'sn_aia_agent'
                        id: '5ad1e0f8ec6853cd8470107e7778b83a'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: 'aa83ba83608f4330b2379e243ab77785'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: 'eeb06ee592da461c83b8b4b666797099'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'cce28c5646b346c5a0191a8c07071c3b'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '546f9c6ebeb149cea12170fd4cfd3562'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'ebbbf726f6b04789b5fba65e20dced92'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '00a13402536e45229677665da97911ca'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: '70def1c95d474303a803a0b9fd5452bf'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'b875e0cd9d76498e882ce6082e02fa8f'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'bff5995ed0554a4abf9962a3a7dd0607'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '0e41106541164267a5b8545a518bc400'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'd68e7061399247fa85a65cc62064e248'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '3399993c2bab41938552eb716fc25154'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7b062b26d422478f805285fa692b553e'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '0f3f6db045e04f82b5f3a2ae0f5685b4'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '0052fc3f503945229f06a852218e34b8'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '610f7a42130c44d982895fdea19cc0d0'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '5a1bed05d45346ac8ff65f5775734349'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '1351e413e5104f6db971524b4d213cce'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '174a52318fb1462796b1718a16ed8bec'
                        key: {
                            sys_security_acl: 'b875e0cd9d76498e882ce6082e02fa8f'
                            sys_user_role: {
                                id: '7fd655042cff4504ab31792ed4a1f4d0'
                                key: {
                                    name: 'x_snc_ai_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '2141f2178a6444188398177765217d2a'
                        key: {
                            agent: '5ad1e0f8ec6853cd8470107e7778b83a'
                            tool: 'af143e39fa27415a9221d6985151c3ee'
                            name: 'x_snc_ai_replay_brief'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '24bc820f3e4d47bb99ca33e9666de335'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '3730b956e5564c449af5989b9dd060ea'
                        key: {
                            endpoint: 'x_snc_ai_replay_assist.do'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '39b4d92acb3f4553a4b9976d67a4a24a'
                        key: {
                            name: 'Editorial Replay specialists'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '3dd47e811cfe4f8fb1219738d264a662'
                        key: {
                            usecase_configuration: '3d2ff4fa719d586daa394d202b44db8a'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '48ea55358f234fbf830e310b95d94742'
                        key: {
                            agent: '3d2ff4fa719d586daa394d202b44db8a'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '605271ec8bc842bc9c971f3155d7fd35'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '6071f04320574028a0d838db2207cfce'
                        key: {
                            agent: '5ad1e0f8ec6853cd8470107e7778b83a'
                            team: {
                                id: '39b4d92acb3f4553a4b9976d67a4a24a'
                                key: {
                                    name: 'Editorial Replay specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '7564d716254643f59df63e81265c6901'
                        key: {
                            target_id: '5ad1e0f8ec6853cd8470107e7778b83a'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '7685c06643224ebbad494e28b4ff0e83'
                        key: {
                            application_file: '3730b956e5564c449af5989b9dd060ea'
                            source_artifact: 'ab594b1003eb4546b308604303fa78fb'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '76fd9062cd24423eb02432f73bf222f2'
                        key: {
                            name: 'x_snc_ai_replay/bundle'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7fd655042cff4504ab31792ed4a1f4d0'
                        key: {
                            name: 'x_snc_ai_replay.operator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80816c23635f42ee85500a592db50262'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '80acda6f99bd4b8bb2eed003de31b7e1'
                        key: {
                            target_id: '3d2ff4fa719d586daa394d202b44db8a'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '839017fcf36142ad8cfc8227fe8a2bd4'
                        key: {
                            name: 'x_snc_ai_replay_inspect'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '85c624098fad4cda81fd99c17a999414'
                        key: {
                            sys_security_acl: '3399993c2bab41938552eb716fc25154'
                            sys_user_role: {
                                id: '7fd655042cff4504ab31792ed4a1f4d0'
                                key: {
                                    name: 'x_snc_ai_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '87698f90516d4891a30f27621fb0353e'
                        key: {
                            agent: '5ad1e0f8ec6853cd8470107e7778b83a'
                            tool: '839017fcf36142ad8cfc8227fe8a2bd4'
                            name: 'x_snc_ai_replay_inspect'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9140bb0bfe1344af9519b93c3e1269bd'
                        key: {
                            name: 'x_snc_ai_replay_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '929a4bcaced94e06b51a8f126984384b'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a79ac186b364483afe9cea8bb8b82e4'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'ab594b1003eb4546b308604303fa78fb'
                        key: {
                            name: 'x_snc_ai_replay_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'af143e39fa27415a9221d6985151c3ee'
                        key: {
                            name: 'x_snc_ai_replay_brief'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b334b815770b48a68f88c18346bdcda2'
                        key: {
                            sys_security_acl: '0f3f6db045e04f82b5f3a2ae0f5685b4'
                            sys_user_role: {
                                id: '7fd655042cff4504ab31792ed4a1f4d0'
                                key: {
                                    name: 'x_snc_ai_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'bcbd2f7d16b04b6183c5734ce5594c02'
                        key: {
                            agent: '5ad1e0f8ec6853cd8470107e7778b83a'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'bda2e769ea0a4c418cd7f5504d21359d'
                        key: {
                            application_file: 'cf9e52b213114f729c2c3aa348aa1325'
                            source_artifact: 'ab594b1003eb4546b308604303fa78fb'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c3d719c39681464abc5b6ef0697fb37a'
                        key: {
                            application_file: '76fd9062cd24423eb02432f73bf222f2'
                            source_artifact: 'ab594b1003eb4546b308604303fa78fb'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c43e0e8071394acc805472fddd2e6ba0'
                        key: {
                            sys_security_acl: '70def1c95d474303a803a0b9fd5452bf'
                            sys_user_role: {
                                id: '7fd655042cff4504ab31792ed4a1f4d0'
                                key: {
                                    name: 'x_snc_ai_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'c5b4aefb806c49c48a4a01d4a52e1fd1'
                        key: {
                            agent: '5ad1e0f8ec6853cd8470107e7778b83a'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca9598129131430b91cc3ad29e4e3675'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'cc65135fc73f48658e8e3b1753ad337f'
                        key: {
                            name: 'x_snc_ai_replay_case'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'cf9e52b213114f729c2c3aa348aa1325'
                        key: {
                            name: 'x_snc_ai_replay/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd680d129fa084ab9bf10dd3e30c6539f'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dae7c027c0574f8ea01f6377e147b4c9'
                        key: {
                            sys_security_acl: 'aa83ba83608f4330b2379e243ab77785'
                            sys_user_role: {
                                id: '7fd655042cff4504ab31792ed4a1f4d0'
                                key: {
                                    name: 'x_snc_ai_replay.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e2d5e2a5173342bb97ef2e461b175510'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e2f293bf7b884826bb8f3d6022178eab'
                        key: {
                            name: 'x_snc_ai_replay_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
