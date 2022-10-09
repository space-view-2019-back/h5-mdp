<template>
  <div id="basicModal">
    <BasicModal v-bind="$attrs" title="文件详情" :getContainer="targetElement">
      <!-- <Table /> -->

      <div class="fileInfo">
        <div class="title">文件信息</div>
        <div class="content">
          <div class="item">类型：</div>
          <div class="item">文件数量：</div>
          <div class="item">大小：</div>
          <div class="item">文件描述：</div>
          <div class="item">起点时间：</div>
          <div class="item">终点时间：</div>
          <div class="item">发布时间：</div>
          <div class="item">下载时间：</div>
          <div class="item">数据来源：</div>
        </div>
      </div>

      <div class="fileTable">
        <div class="title">详细信息</div>
        <div class="container">
          <div class="table-herder">
            <div class="name">
              <!--  <Checkbox v-model:checked="checkedAll" /> -->
              文件名称
            </div>
            <div class="size item"> 文件大小 </div>
            <div class="type item"> 文件类型 </div>
            <div class="date item"> 创建时间 </div>
            <div class="operation item">下载</div>
          </div>
          <Tree
            checkable
            :tree-data="treeData"
            v-model:expandedKeys="expandedKeys"
            v-model:selectedKeys="selectedKeys"
            v-model:checkedKeys="checkedKeys"
            :replace-fields="replaceFields"
          >
            <template #title="row">
              <div class="tree-node">
                <div class="name item">leaf 0-1 {{ row.name }} {{}}</div>
                <div class="size item">1024</div>
                <div class="type item">mp3</div>
                <div class="date item">2020-08-01</div>
                <div class="operation item"> <a-button type="link">下载</a-button></div>
              </div>
            </template>
          </Tree>
        </div>
      </div>
    </BasicModal>
  </div>
</template>

<script lang="ts" setup>
  import { ref, watch } from 'vue';
  import { Tree, Checkbox } from 'ant-design-vue';
  import { BasicModal } from '/@/components/Modal';
  import { TreeDataItem } from 'ant-design-vue/es/tree/Tree';
  import Table from './FolderInfoTable.vue';

  // （受控）展开指定的树节点
  const expandedKeys = ref<string[]>(['0-0-0', '0-0-1']);
  // （受控）设置选中的树节点
  const selectedKeys = ref<string[]>(['0-0-0', '0-0-1']);
  // 	（受控）选中复选框的树节点
  const checkedKeys = ref<string[]>(['0-0-1-0', '0-0-1']);

  // 全选按钮
  // const checkedAll = ref<boolean>(false);

  const replaceFields = {
    children: 'child',
    title: 'name',
  };

  const arr: TreeDataItem[] = [
    {
      name: 'parent 1',
      key: '0-0',
      child: [
        {
          name: '张晨成',
          key: '0-0-0',
          child: [
            { name: 'leaf', key: '0-0-0-0' },
            { name: 'leaf', key: '0-0-0-1' },
          ],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
        {
          name: 'parent 1-1',
          key: '0-0-1',
          child: [{ key: '0-0-1-0', name: 'zcvc' }],
        },
      ],
    },
  ];
  const treeData = ref(arr);

  watch(expandedKeys, () => {
    console.log('expandedKeys', expandedKeys.value);
  });
  watch(selectedKeys, () => {
    console.log('selectedKeys', selectedKeys.value);
  });
  watch(checkedKeys, () => {
    console.log('checkedKeys', checkedKeys.value);
  });

  const targetElement = () => {
    console.log();

    return document.getElementById('basicModal');
  };
</script>

<style lang="less" scoped>
  #basicModal {
    ::v-deep .vben-basic-title {
      font-size: 20px;
    }
  }
  .operation {
    button {
      padding: 0;
      height: 0;
    }
  }
  .fileInfo {
    margin-bottom: 30px;
    .title {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 12px;
    }
    .content {
      display: flex;
      flex-wrap: wrap;
      .item {
        width: 33.33%;
        font-size: 16px;
        margin-bottom: 18px;
      }
    }
  }
  .fileTable {
    .title {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 12px;
    }
    .container {
      border: 1px solid #e9ebef;
      .table-herder {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 40px;
        font-size: 16px;
        background-color: #f8f8f9;
        div {
          border-left: 1px solid #dbdfe1;
          padding-left: 10px;
          text-align: left;
          &:first-child {
            border: 0;
          }
        }
        .name {
          flex: 1;
        }
        .item {
          width: 185px;
        }
      }
      .ant-tree {
        min-height: 310px;
        max-height: 500px;
        overflow-y: auto;
        overflow-x: hidden;
        ::v-deep(li) {
          .ant-tree-node-content-wrapper {
            width: 96%;
            .tree-node {
              display: flex;
              align-content: center;
              div {
                text-align: left;
                padding-left: 15px;
              }
              .name {
                flex: 1;
              }
              .item {
                font-size: 14px;
                width: 185px;
                font-weight: 500;
              }
            }
          }
        }
      }
    }
  }
</style>
