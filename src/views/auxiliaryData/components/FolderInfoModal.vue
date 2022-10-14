<template>
  <div id="basicModal">
    <BasicModal v-bind="$attrs" title="文件详情" :getContainer="targetElement">
      <!-- <Table /> -->

      <div class="fileInfo">
        <div class="title">文件信息</div>
        <div class="content">
          <div class="item" style="width: 100%">文件描述：{{ props.fileInfo.fileName }}</div>
          <div class="item">类型：{{ getFileType(props.fileInfo.type) }}</div>
          <div class="item">文件数量：{{ props.fileInfo.fileNum }}</div>
          <div class="item">大小：{{ getSize(props.fileInfo.fileSize) }}</div>
          <div class="item">起点时间：{{ props.fileInfo.startTime }}</div>
          <div class="item">终点时间：{{ props.fileInfo.endTime }}</div>
          <div class="item">发布时间：{{ props.fileInfo.fileTime }}</div>
          <div class="item">下载时间：{{ props.fileInfo.createTime }}</div>
          <div class="item">数据来源：{{ props.fileInfo.srcType }}</div>
        </div>
      </div>

      <div class="fileTable">
        <div class="title">
          <div class="text">详细信息</div>
          <div class="download">
            <a-button
              @click="selectDownload()"
              type="primary"
              :loading="btnLoading"
              v-if="checkedKeys.length"
              >下载</a-button
            >
          </div>
        </div>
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
            :tree-data="props.fileDetail"
            v-model:expandedKeys="expandedKeys"
            v-model:selectedKeys="selectedKeys"
            v-model:checkedKeys="checkedKeys"
            :replace-fields="replaceFields"
          >
            <template #title="row">
              <div class="tree-node">
                <div class="name item">{{ row.fileName }} {{}}</div>
                <div class="size item">{{ getSize(row.fileSize) }}</div>
                <div class="type item">{{ getFileType(row.type) }}</div>
                <div class="date item">{{ row.createTime }}</div>
                <div class="operation item">
                  <a-button type="link" @click="downloadFile(row)">下载</a-button></div
                >
              </div>
            </template>
          </Tree>
        </div>
      </div>
    </BasicModal>
  </div>
</template>

<script lang="ts" setup>
  import { ref, watch, defineProps, nextTick } from 'vue';
  import { Tree } from 'ant-design-vue';
  import { BasicModal } from '/@/components/Modal';
  import { downloadUrl } from '/@/api/dataAdmin/auxiliaryData';
  import { getSize, download } from '/@/utils/index';

  const props = defineProps(['fileDetail', 'getFileType', 'fileInfo']);

  // （受控）展开指定的树节点
  const expandedKeys = ref<string[]>([]);
  // （受控）设置选中的树节点
  const selectedKeys = ref<string[]>([]);
  // 	（受控）选中复选框的树节点
  const checkedKeys = ref<string[]>([]);

 
  const replaceFields = {
    children: 'child', // 子级使用字段
  };

  // 点击选中
  watch(selectedKeys, (current, prev) => {
    if (!current[0] && prev[0]) {
      checkedKeys.value.splice(
        checkedKeys.value.findIndex((item) => item === prev[0]),
        1,
      );
      return;
    }

    const nodeIndex = { ...selectedKeys.value }[0];
    if (checkedKeys.value.includes(nodeIndex)) {
      checkedKeys.value.splice(
        checkedKeys.value.findIndex((item) => item === nodeIndex),
        1,
      );
    } else {
      checkedKeys.value.push(nodeIndex);
    }
  });

  // 挂载到指定元素
  const targetElement = () => {
    return document.getElementById('basicModal');
  };

  // 下载文件
  const downloadFile = (row) => {
    const url = `${downloadUrl}?idList=${row.id}`;
    const fileName = `${row.id}.txt`;
    download(url, fileName);
  };

  // 批量下载
  const btnLoading = ref<boolean>(false);
  const selectDownload = () => {
    btnLoading.value = true;
    // 获取到ids
    const ids = [];
    props.fileDetail.forEach((item, index) => {
      if (checkedKeys.value.includes(`0-${index}`)) {
        ids.push(item.id);
      }
    });

    ids.forEach((item, index) => {
      const url = `${downloadUrl}?idList=${item}`;
      const fileName = `${item}`;
      setTimeout(() => {
        console.log(url);
        download(url, fileName);
      }, 100 * (index + 1));
    });

    nextTick(() => {
      checkedKeys.value = [];
      btnLoading.value = false;
    });
  };
</script>

<style lang="less" scoped>
  #basicModal {
    ::v-deep .vben-basic-title {
      font-size: 20px;
    }
    ::v-deep .scrollbar__view > div {
      display: flex;
      flex-direction: column;
      height: 100%;

      .fileInfo {
        flex: 0 1 auto;
      }
      .container {
        flex: 1 1 auto;
        overflow-y: auto;
      }
    }
  }
  .operation {
    button {
      padding: 0;
      height: 0;
    }
  }

  .fileInfo {
    margin-bottom: 10px;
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
      display: flex;
      .text {
        flex: 1;
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 12px;
      }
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
        height: 300px;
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
