import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    assistant: {
                        table: 'sn_aia_agent'
                        id: 'c086cb0c16bc45ddb1721298bc366469'
                    }
                    'assistant-access': {
                        table: 'sys_security_acl'
                        id: '365da029116343ebad9a686253dc79c3'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'a2be99e923de47bc8e9c0d5f65e3e2b0'
                    }
                    decide: {
                        table: 'sys_ws_operation'
                        id: 'edcb7016f8044664b1abb948bc5ce9b5'
                    }
                    'decision-api': {
                        table: 'sys_ws_definition'
                        id: 'fbb4a08b4f10456395780a6bb2f11b72'
                    }
                    'decision-lookup': {
                        table: 'sys_script_include'
                        id: '9aeaab87fe2f4d7e96d40f74086fba4e'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: '801d6a948d974d828e21e46638d2232d'
                    }
                    engine: {
                        table: 'sys_script_include'
                        id: 'cdb1d0fc4c30440bba923f351498e156'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: 'd5738a1372c347439d4e7ca5027448aa'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '1e12939f6d0b481a8c1e4936e10ca870'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '55a5ab099f6d4ae0820786522455a925'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: 'c54accda478e40da903d70616e8ce45a'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '6e7fb318e86f426b9cead48afe620a14'
                    }
                    lookup: {
                        table: 'sys_ws_operation'
                        id: '4ab72111803d426890adad367daff327'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '557ba10c431e40cba625346fe812ecc0'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: 'add5f130b34744e48c49f5e37eac38ce'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: 'd73de52ab22e45089d05234f46667b88'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '2da913b2bd3f4a358284d3af2ae35c56'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1835c7ebdc52404990f11702c06e3dba'
                    }
                    'page-access': {
                        table: 'sys_security_acl'
                        id: '94b7f5998f3d490994ae3adfc189355b'
                    }
                    protocol: {
                        table: 'sys_ws_operation'
                        id: '2d57ffaf2d074c34800c8f9deffe1eae'
                    }
                    'review-create': {
                        table: 'sys_security_acl'
                        id: 'd5cf8acbaa2347739709078e3bc66481'
                    }
                    'review-delete': {
                        table: 'sys_security_acl'
                        id: 'b8df1bf18a6b4259849c20f3913aa8c3'
                    }
                    'review-read': {
                        table: 'sys_security_acl'
                        id: '4fcb75a0c8d74b0aab1b680f79ebdb98'
                    }
                    'review-write': {
                        table: 'sys_security_acl'
                        id: 'ac781530575d440ba4baee72f9430f69'
                    }
                    'run-create': {
                        table: 'sys_security_acl'
                        id: 'f546c7036e7144ee9ab2645b5eaead40'
                    }
                    'run-delete': {
                        table: 'sys_security_acl'
                        id: '0e4e96debfbe4a229c92a80a9e434b66'
                    }
                    'run-read': {
                        table: 'sys_security_acl'
                        id: '92ed75cde562448eaa9467664236cddd'
                    }
                    'run-write': {
                        table: 'sys_security_acl'
                        id: '8534d9d0ff1849c482d208cd56270893'
                    }
                    src_server_agent_server_js: {
                        table: 'sys_module'
                        id: 'e0d2abe6e10f4c0eaf253891eff90277'
                    }
                    src_server_DecisionLookup_server_js: {
                        table: 'sys_module'
                        id: 'fe4c4ef413ed4dc8ad353e5f00c5d017'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: 'c5e366445f7240fa83dfa542660b4147'
                    }
                    src_server_engine_server_js: {
                        table: 'sys_module'
                        id: 'ee8c248bab2f4939a8bf999acde265ec'
                    }
                    src_server_lookup_server_js: {
                        table: 'sys_module'
                        id: 'e6dfa1e3ecaf4343b9e0ca310e8af912'
                    }
                    src_server_mcp_server_js: {
                        table: 'sys_module'
                        id: '52583acc94454bc4bf9badbeb400ea7b'
                    }
                    src_server_run_server_js: {
                        table: 'sys_module'
                        id: '2be3f86a7deb46e4930154799c7de4b0'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'e6942842a4864d19a9b748a62e3e3d8d'
                    }
                    workflow: {
                        table: 'sn_aia_usecase'
                        id: 'e3a2e02cc164400fbae2fd78948f17fc'
                    }
                    'workflow-access': {
                        table: 'sys_security_acl'
                        id: '60e952702aef4dffb76867c6914208f7'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '0023ed293c1d4bfc9e99d35e67f6f52b'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0486161050414b63b07f9f0e4eef76d6'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '0994460627e0457a80fe020c7df18aea'
                        key: {
                            agent: 'c086cb0c16bc45ddb1721298bc366469'
                            tool: '56e002aeb1394f3cac71128f0f73de7c'
                            name: 'x_snc_lp_replay_evaluate'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '0afe79fbb48c42c3b9073af7a70a629e'
                        key: {
                            agent: 'c086cb0c16bc45ddb1721298bc366469'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1045508580224410b25c86efae71b290'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1cc981ecbc6445b8b834c7fd7507fc11'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1ecb76a79e534a5a88ab9fa412951972'
                        key: {
                            name: 'x_snc_lp_replay_request'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '22cae209f886435490a2b90ce44a2b0b'
                        key: {
                            name: 'x_snc_lp_replay_request'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '2d62d8bb02c94131bcf6ca6b03d30e37'
                        key: {
                            name: 'x_snc_lp_replay_workbench.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '3c0fbbc826044ba395527fb127bbc72a'
                        key: {
                            name: 'x_snc_lp_replay/main'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3e00b10ca8044a668624ac76bcf37d8b'
                        key: {
                            application_file: '474743522815442ba3efe6c71c214a82'
                            source_artifact: '2d62d8bb02c94131bcf6ca6b03d30e37'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '474743522815442ba3efe6c71c214a82'
                        key: {
                            name: 'x_snc_lp_replay/main.js.map'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '47f48045dc794d299be1d952617638e7'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '49ac22c0e1f8456a8dd227e5dc2d4c54'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'verdict'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4db916d5bfc0455aa2635e8b3ca7aa2e'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '4e1b14ff82de4ee493371ef20ea9c124'
                        key: {
                            endpoint: 'x_snc_lp_replay_workbench.do'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '56e002aeb1394f3cac71128f0f73de7c'
                        key: {
                            name: 'x_snc_lp_replay_evaluate'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '5b70b242b63b47469d2e423b74a481ef'
                        key: {
                            usecase_configuration: 'e3a2e02cc164400fbae2fd78948f17fc'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5cc0045f6584455591d8abbf0c54b771'
                        key: {
                            name: 'x_snc_lp_replay.requester'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5cef7e32cffb4f598695d08a09afb4bd'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '64f6c7c20d9f4ef1824da46882e8f7ff'
                        key: {
                            target_id: 'c086cb0c16bc45ddb1721298bc366469'
                            version_name: 'Evidence policy'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '67ae89aa5db54a25b15575bd3e02df84'
                        key: {
                            name: 'x_snc_lp_replay_run'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69464bf75aae4024b4beeb5ed67ad2e9'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'snapshot'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6f0a6673be96473ba2e32c462008c13c'
                        key: {
                            sys_security_acl: '94b7f5998f3d490994ae3adfc189355b'
                            sys_user_role: {
                                id: '5cc0045f6584455591d8abbf0c54b771'
                                key: {
                                    name: 'x_snc_lp_replay.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '74735a2dd45148b78f3e0e8b96172930'
                        key: {
                            sys_security_acl: '55a5ab099f6d4ae0820786522455a925'
                            sys_user_role: {
                                id: '5cc0045f6584455591d8abbf0c54b771'
                                key: {
                                    name: 'x_snc_lp_replay.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e5ec257dd844339af5c5e8385f97e96'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'owner_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7efc95f03a3140519f59308d0717bb6b'
                        key: {
                            sys_security_acl: '60e952702aef4dffb76867c6914208f7'
                            sys_user_role: {
                                id: '5cc0045f6584455591d8abbf0c54b771'
                                key: {
                                    name: 'x_snc_lp_replay.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7f839b32dd494816ae8ba2aa5544d5b7'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '803d1d6647c846c68648274212f56a02'
                        key: {
                            application_file: '4e1b14ff82de4ee493371ef20ea9c124'
                            source_artifact: '2d62d8bb02c94131bcf6ca6b03d30e37'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '829318e7283f4a1e9d188ecc7c2b571e'
                        key: {
                            sys_security_acl: '365da029116343ebad9a686253dc79c3'
                            sys_user_role: {
                                id: '5cc0045f6584455591d8abbf0c54b771'
                                key: {
                                    name: 'x_snc_lp_replay.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '897cf3acfd7c4fcc9de386e0ba16a87c'
                        key: {
                            name: 'x_snc_lp_replay/vendor-react-dom--37d902c4'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '8b0c3d071abb4d0688534bb77adb91bc'
                        key: {
                            agent: 'e3a2e02cc164400fbae2fd78948f17fc'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '8c628cbf981c41e7843a30f5aa93c8b7'
                        key: {
                            target_id: 'e3a2e02cc164400fbae2fd78948f17fc'
                            version_name: 'Read-only analysis'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8eb3c1a1f6ca4baba65eae66ee994797'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '96aa64aae6414fe8ae89726d20d7ac01'
                        key: {
                            name: 'x_snc_lp_replay_review'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '98277a88a348445583d682759bf1ed36'
                        key: {
                            sys_security_acl: '55a5ab099f6d4ae0820786522455a925'
                            sys_user_role: {
                                id: 'f97f8161e1cb4cb89c83200da64dfa4e'
                                key: {
                                    name: 'x_snc_lp_replay.reviewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '98a1e5f016874f6abe0c2c680ce98e05'
                        key: {
                            name: 'Editorial Replay Reviewers'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9c3a40fb14114aaa931d68948b5683aa'
                        key: {
                            name: 'x_snc_lp_replay_review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0a54daed687461badecb86820c1a7de'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0f7e25dad35449caf1e610d7dce3e9e'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a191f074148d4680927f5f74e1cf44b0'
                        key: {
                            name: 'x_snc_lp_replay/vendor-react-dom--37d902c4.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a8d94bc0cd534cf2906802b5a4749e03'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'adb93336f27d4234b50afb49e1cf7b4d'
                        key: {
                            sys_security_acl: '2da913b2bd3f4a358284d3af2ae35c56'
                            sys_user_role: {
                                id: '5cc0045f6584455591d8abbf0c54b771'
                                key: {
                                    name: 'x_snc_lp_replay.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b837ac2e0e60485fb8cd83687d2670f7'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'owner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ba35b3659fdf4b55b42ac8b220232bcf'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'bbe4748c4caf431384f23746067d9868'
                        key: {
                            application_file: '3c0fbbc826044ba395527fb127bbc72a'
                            source_artifact: '2d62d8bb02c94131bcf6ca6b03d30e37'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc5ba1e801e949059a80eb5a242996f4'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'result_json'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c17bd856e4e9489d95a95530a9d78d2b'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c235477d137c4638abf9b93aed2428e6'
                        key: {
                            name: 'x_snc_lp_replay_run'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c31e47e0ca4943f98a16cdb4a4a4dabd'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c361e884fee3402181e9be054055e00c'
                        key: {
                            application_file: 'a191f074148d4680927f5f74e1cf44b0'
                            source_artifact: '2d62d8bb02c94131bcf6ca6b03d30e37'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c49d9638a5944fdda8634175b9a752ab'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c6383089ae644da7a02ad6da8eecf500'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ccdf079d964f4753a0f765d596d10f1d'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'reviewer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cf1870dc6d3d466d93342b7225834dd6'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'result_json'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'd2ecda6691ff496c9d959e68d5795e3b'
                        key: {
                            agent: 'c086cb0c16bc45ddb1721298bc366469'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: 'de2fd05642974d5e96f09b6d645c72ff'
                        key: {
                            agent: 'c086cb0c16bc45ddb1721298bc366469'
                            team: {
                                id: '98a1e5f016874f6abe0c2c680ce98e05'
                                key: {
                                    name: 'Editorial Replay Reviewers'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0e7cade9c6f4a75bd4d5e2cd92a10f7'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'key_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'e4756c67c8e84f69831197b82eb575a7'
                        key: {
                            rest_message: 'd5738a1372c347439d4e7ca5027448aa'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e58d5eb27a0c41e2b6f6fb390f484108'
                        key: {
                            sys_security_acl: 'e6942842a4864d19a9b748a62e3e3d8d'
                            sys_user_role: {
                                id: '5cc0045f6584455591d8abbf0c54b771'
                                key: {
                                    name: 'x_snc_lp_replay.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e88d2731c501429d8c5f632da39851c2'
                        key: {
                            application_file: '897cf3acfd7c4fcc9de386e0ba16a87c'
                            source_artifact: '2d62d8bb02c94131bcf6ca6b03d30e37'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec8228889a494cd5b2d54a8d7eca0433'
                        key: {
                            name: 'x_snc_lp_replay_review'
                            element: 'reviewer_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f1046c67328e4546a236d6f1af9d9154'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6fb2b77872c49ad931681775a01d05b'
                        key: {
                            name: 'x_snc_lp_replay_run'
                            element: 'key_id'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'f97f8161e1cb4cb89c83200da64dfa4e'
                        key: {
                            name: 'x_snc_lp_replay.reviewer'
                        }
                    },
                ]
            }
        }
    }
}
