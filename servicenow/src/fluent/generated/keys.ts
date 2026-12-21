import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'a2be99e923de47bc8e9c0d5f65e3e2b0'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: '801d6a948d974d828e21e46638d2232d'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: 'd5738a1372c347439d4e7ca5027448aa'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '1e12939f6d0b481a8c1e4936e10ca870'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: 'c54accda478e40da903d70616e8ce45a'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '6e7fb318e86f426b9cead48afe620a14'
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
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: 'c5e366445f7240fa83dfa542660b4147'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'e6942842a4864d19a9b748a62e3e3d8d'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '0486161050414b63b07f9f0e4eef76d6'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'stage'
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
                        table: 'sn_glider_source_artifact_m2m'
                        id: '803d1d6647c846c68648274212f56a02'
                        key: {
                            application_file: '4e1b14ff82de4ee493371ef20ea9c124'
                            source_artifact: '2d62d8bb02c94131bcf6ca6b03d30e37'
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
                        table: 'sys_dictionary'
                        id: 'a0a54daed687461badecb86820c1a7de'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'payload'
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
                        table: 'sys_dictionary'
                        id: 'c17bd856e4e9489d95a95530a9d78d2b'
                        key: {
                            name: 'x_snc_lp_replay_request'
                            element: 'NULL'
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
                ]
            }
        }
    }
}
